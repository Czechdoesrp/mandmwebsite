// Public: checks objective answers and accusations on the server so answers never reach the browser.
import { getCase, getAdmin, siteUser, recordSolve, getDb, BADGES, dropOpen, isClosed, norm, json, readBody } from "../lib/dd.js";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  const body = await readBody(event);
  const admin = !!getAdmin(event);
  const preview = admin && body.preview === true;
  const c = await getCase(body.caseId);
  if (!c || (c.status !== "published" && !admin)) return json(404, { error: "Case not found" });
  if (isClosed(c, preview)) return json(403, { error: "This case is closed.", closed: true });

  if (body.accuse) {
    const d = (c.drops || []).find((x) => x.final);
    if (!d || !dropOpen(d, preview)) return json(403, { error: "The final drop isn't open yet." });
    const a = d.accusation || {};
    const { k, m, w } = body.accuse;
    const right = (k === a.killer) + (m === a.motive) + (w === a.weapon);
    if (right !== 3) return json(200, { right, correct: false });
    // Logged in with Discord? Record the solve so the case badge shows on their profile.
    // Previews and drafts don't count. Solves made before logging in are sent again by the game once the player logs in.
    const out = { right, correct: true, solution: a.solution || "" };
    const user = siteUser(event);
    if (user && !preview && c.status === "published") {
      try {
        out.firstSolve = await recordSolve(user, c.id, body.result || {});
        out.recorded = true;
        const b = await (await getDb()).collection(BADGES).doc(c.id).get();
        if (b.exists && b.data().image) out.badge = { name: b.data().name || "", desc: b.data().desc || "", image: b.data().image };
      } catch (e) {
        console.error("dd solve", e);
      }
    }
    return json(200, out);
  }

  const d = (c.drops || []).find((x) => x.n === Number(body.n) && !x.final);
  if (!d || !dropOpen(d, preview)) return json(403, { error: "That drop isn't open yet." });
  const o = d.objective || {};
  const ok = (o.answers || []).map(norm).filter(Boolean).includes(norm(body.answer));
  if (!ok) return json(200, { correct: false });
  return json(200, { correct: true, debrief: o.debrief || "", display: o.answers[0] });
};
