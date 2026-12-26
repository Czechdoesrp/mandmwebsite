// Dead Drop case badges.
//   GET  → { badges: { caseId: { name, desc, image, title } } } for published cases (public; shown in the game and on /profile)
//   POST → admin only: { action: "list" } every case with its badge, { action: "save", caseId, name, desc, image }, { action: "delete", caseId }
// The badge picture is stored in Firestore as a small data URL (the admin page shrinks it to 256 x 256 before sending).
import { getDb, getAdmin, listCases, getCase, json, readBody, BADGES } from "../lib/dd.js";

const MAX_IMAGE = 300000; // characters of data URL, about 220 KB of picture
const IMG = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
const clean = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

async function allBadges() {
  const snap = await (await getDb()).collection(BADGES).get();
  const out = {};
  snap.forEach((d) => { out[d.id] = d.data(); });
  return out;
}

export const handler = async (event) => {
  try {
    if (event.httpMethod === "GET") {
      const [badges, cases] = await Promise.all([allBadges(), listCases()]);
      const out = {};
      for (const c of cases) {
        const b = badges[c.id];
        if (c.status === "published" && b && b.image) out[c.id] = { name: b.name || c.title, desc: b.desc || "", image: b.image, title: c.title || "", number: c.number || "" };
      }
      return json(200, { badges: out });
    }
    if (event.httpMethod !== "POST") return json(405, { error: "GET or POST only" });
    if (!getAdmin(event)) return json(401, { error: "Admins only. Log in with Discord on /admin." });
    const body = await readBody(event);
    const col = (await getDb()).collection(BADGES);
    switch (body.action) {
      case "list": {
        const [badges, cases] = await Promise.all([allBadges(), listCases()]);
        const rows = cases
          .map((c) => ({ id: c.id, title: c.title || "Untitled", number: c.number || "", status: c.status || "draft", closed: !!c.closed, badge: badges[c.id] || null }))
          .sort((a, b) => String(b.number).localeCompare(String(a.number)) || a.title.localeCompare(b.title));
        return json(200, { cases: rows });
      }
      case "save": {
        const c = await getCase(body.caseId);
        if (!c) return json(404, { error: "That case doesn't exist." });
        const image = String(body.image || "");
        if (!IMG.test(image)) return json(400, { error: "Pick a PNG, JPG, WebP or GIF picture for the badge." });
        if (image.length > MAX_IMAGE) return json(400, { error: "That picture is too big. Try a smaller one." });
        const doc = { name: clean(body.name, 60) || c.title || "Case closed", desc: clean(body.desc, 200), image, updatedAt: Date.now() };
        await col.doc(c.id).set(doc);
        return json(200, { ok: true, badge: doc });
      }
      case "delete": {
        if (!/^[a-z0-9-]{3,80}$/.test(String(body.caseId || ""))) return json(400, { error: "Bad case." });
        await col.doc(body.caseId).delete();
        return json(200, { ok: true });
      }
      default:
        return json(400, { error: "Unknown action" });
    }
  } catch (e) {
    return json(500, { error: "Server error: " + (e.message || e) });
  }
};
