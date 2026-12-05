// Public: checks objective answers and accusations on the server so answers never reach the browser.
import { getCase, getAdmin, dropOpen, norm, json, readBody } from "../lib/dd.js";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  const body = await readBody(event);
  const admin = !!getAdmin(event);
  const preview = admin && body.preview === true;
  const c = await getCase(body.caseId);
  if (!c || (c.status !== "published" && !admin)) return json(404, { error: "Case not found" });

  if (body.accuse) {
    const d = (c.drops || []).find((x) => x.final);
    if (!d || !dropOpen(d, preview)) return json(403, { error: "The final drop isn't open yet." });
    const a = d.accusation || {};
    const { k, m, w } = body.accuse;
    const right = (k === a.killer) + (m === a.motive) + (w === a.weapon);
    return json(200, right === 3 ? { right, correct: true, solution: a.solution || "" } : { right, correct: false });
  }

  const d = (c.drops || []).find((x) => x.n === Number(body.n) && !x.final);
  if (!d || !dropOpen(d, preview)) return json(403, { error: "That drop isn't open yet." });
  const o = d.objective || {};
  const ok = (o.answers || []).map(norm).filter(Boolean).includes(norm(body.answer));
  if (!ok) return json(200, { correct: false });
  return json(200, { correct: true, debrief: o.debrief || "", display: o.answers[0] });
};
