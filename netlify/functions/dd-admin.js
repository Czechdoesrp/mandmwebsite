// Admin API for the Dead Drop panel. Every action except whoami/logout needs a Discord admin session.
import { getDb, COLLECTION, getCase, listCases, getAdmin, json, readBody, validateCase, clearCookie } from "../lib/dd.js";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  const body = await readBody(event);
  const me = getAdmin(event);

  if (body.action === "whoami") return json(200, { admin: me ? { id: me.id, name: me.name } : null });
  if (body.action === "logout") return json(200, { ok: true }, { "set-cookie": clearCookie });
  if (!me) return json(401, { error: "Not logged in" });

  const col = (await getDb()).collection(COLLECTION);
  try {
    switch (body.action) {
      case "list": {
        const all = await listCases();
        return json(200, {
          cases: all
            .map((c) => ({ id: c.id, title: c.title, number: c.number, status: c.status || "draft", closed: !!c.closed, updatedAt: c.updatedAt || 0, firstRelease: (c.drops && c.drops[0] && c.drops[0].release) || null, drops: (c.drops || []).length }))
            .sort((a, b) => b.updatedAt - a.updatedAt),
        });
      }
      case "get": {
        const c = await getCase(body.id);
        return c ? json(200, { case: c }) : json(404, { error: "Not found" });
      }
      case "save": {
        const c = body.case || {};
        if (!/^[a-z0-9-]{3,80}$/.test(c.id || "")) return json(400, { error: "Case ID must be 3–80 lowercase letters, numbers or dashes." });
        const existing = await getCase(c.id);
        const doc = { ...c, status: existing ? existing.status || "draft" : "draft", createdAt: existing ? existing.createdAt || Date.now() : Date.now(), updatedAt: Date.now(), updatedBy: me.name };
        delete doc.id;
        // Only the close and reopen actions change these, so an editor tab left open can't reopen a case by saving
        delete doc.closed;
        delete doc.closedAt;
        if (existing && existing.closed) Object.assign(doc, { closed: true, closedAt: existing.closedAt || Date.now() });
        // Editing a published case must stay valid
        if (doc.status === "published") {
          const errs = validateCase({ ...doc, id: c.id });
          if (errs.length) return json(400, { error: "This case is published, so it has to stay valid. Fix these first or unpublish it.", errors: errs });
        }
        const size = Buffer.byteLength(JSON.stringify(doc));
        if (size > 900000) return json(400, { error: "Case is too large to save (Firestore 1 MB limit). Trim some documents." });
        await col.doc(c.id).set(doc);
        return json(200, { ok: true, status: doc.status, closed: !!doc.closed, updatedAt: doc.updatedAt });
      }
      case "publish":
      case "unpublish": {
        const c = await getCase(body.id);
        if (!c) return json(404, { error: "Not found" });
        if (body.action === "publish") {
          const errs = validateCase(c);
          if (errs.length) return json(400, { error: "Fix these before publishing.", errors: errs });
        }
        const { id, closed, closedAt, ...rest } = c; // publishing or unpublishing clears "closed"
        await col.doc(body.id).set({ ...rest, status: body.action === "publish" ? "published" : "draft", updatedAt: Date.now() });
        return json(200, { ok: true });
      }
      // Close: ends play for everyone, keeps the case listed and keeps earned badges. Reopen: play carries on where it was.
      case "close":
      case "reopen": {
        const c = await getCase(body.id);
        if (!c) return json(404, { error: "Not found" });
        if (c.status !== "published") return json(400, { error: "Only a published case can be closed or reopened." });
        const { id, closed, closedAt, ...rest } = c;
        await col.doc(body.id).set(body.action === "close" ? { ...rest, closed: true, closedAt: Date.now() } : rest);
        return json(200, { ok: true });
      }
      case "validate": {
        return json(200, { errors: validateCase(body.case || {}) });
      }
      case "delete": {
        await col.doc(body.id).delete();
        return json(200, { ok: true });
      }
      default:
        return json(400, { error: "Unknown action" });
    }
  } catch (e) {
    return json(500, { error: "Server error: " + (e.message || e) });
  }
};
