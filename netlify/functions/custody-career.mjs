// GET /custody/api/career → your saved career (rank, rep, streak, nemesis), so it follows your Discord account between devices.
import { json, readSession } from '../lib/custody/util.mjs';
import { getDoc } from '../lib/custody/firestore.mjs';

export default async (req) => {
  const user = readSession(req);
  if (!user) return json({ error: 'Log in with Discord.' }, 401);
  try {
    const p = await getDoc(`coc_players/${user.id}`);
    return json({ career: (p && p.career) || null });
  } catch (e) {
    console.error(e);
    return json({ error: 'Career unavailable right now.' }, 503);
  }
};

export const config = { path: '/custody/api/career' };
