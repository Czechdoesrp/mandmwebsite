// GET /custody/api/board → the Case of the Week and its top 10, the all-time boards, and your own record
import { json, readSession } from '../lib/custody/util.mjs';
import { getDoc } from '../lib/custody/firestore.mjs';
import { currentWeek, topWeek, topCases, topCareers } from '../lib/custody/game.mjs';

const pub = c => c && { id: c.id, title: c.title, blurb: c.blurb, seed: c.seed, mutators: c.mutators || [], attempts: c.attempts, startedAt: c.startedAt };

export default async (req) => {
  try {
    const user = readSession(req);
    const w = await currentWeek();
    const [weekTop, cases, careers, me, mine] = await Promise.all([
      w ? topWeek(w.id, 10) : [], topCases(10), topCareers(10),
      user ? getDoc(`coc_players/${user.id}`) : null,
      user && w ? getDoc(`coc_challenges/${w.id}/entries/${user.id}`) : null,
    ]);
    return json({
      week: pub(w), weekTop, cases, careers,
      me: me ? { bestCase: me.bestCase || 0, rep: me.rep || 0, cases: me.cases || 0 } : null,
      myWeek: mine ? { score: mine.score, attempts: mine.attempts } : null,
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Leaderboard unavailable right now.' }, 503);
  }
};

export const config = { path: '/custody/api/board' };
