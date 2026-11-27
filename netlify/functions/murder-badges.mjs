// GET /api/badges[?uid=] — a player's badges and how rare each one is.  POST /api/badges {claims} — story badges from the game.
import { json, readSession } from '../lib/murder/util.mjs';
import { badgeReport, claimable, award } from '../lib/murder/badges.mjs';

export default async (req) => {
  const user = readSession(req);
  try {
    if (req.method === 'GET') {
      const uid = new URL(req.url).searchParams.get('uid') || (user && user.id) || null;
      return json(await badgeReport(uid));
    }
    if (req.method !== 'POST') return json({ error: 'GET or POST only' }, 405);
    if (!user) return json({ error: 'Log in with Discord to save badges.' }, 401);
    if (!user.member) return json({ error: 'Join the Discord server to save badges.' }, 403);
    let b; try { b = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
    const fresh = await award(user, claimable(b.claims));
    return json({ ok: true, badges: fresh });
  } catch (e) { console.error(e); return json({ error: 'Badges are unavailable right now.' }, 500); }
};

export const config = { path: '/murder/api/badges' };
