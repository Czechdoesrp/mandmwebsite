// GET  /api/badges  → your badges + how many players have each one
// POST /api/badges  → { ids, lifeId? } save newly earned badges (checked on the server)
import { json, readSession } from '../lib/neighbor/util.mjs';
import { getDoc } from '../lib/neighbor/firestore.mjs';
import { award, getStats } from '../lib/neighbor/badges.mjs';

export default async (req) => {
  const user = readSession(req);
  if (!user) return json({ error: 'Log in with Discord to keep your badges.' }, 401);
  try {
    if (req.method === 'GET') {
      const [doc, stats] = await Promise.all([getDoc(`badges/${user.id}`), getStats()]);
      return json({ mine: (doc && doc.have) || {}, stats });
    }
    if (req.method !== 'POST') return json({ error: 'GET or POST only' }, 405);
    let b;
    try { b = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
    const ids = Array.isArray(b.ids) ? b.ids.filter(x => typeof x === 'string').slice(0, 60) : [];
    const r = await award(user, ids, { lifeId: typeof b.lifeId === 'string' ? b.lifeId : null });
    return json({ ok: true, added: r.added, server: r.server, stats: r.stats || (await getStats()) });
  } catch (e) {
    console.error(e);
    return json({ error: 'Badges are unavailable right now.' }, 503);
  }
};

export const config = { path: '/neighbor/api/badges' };
