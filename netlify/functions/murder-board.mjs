// GET /api/board → career and single-case top 10s, the current weekly challenge and its top 10, and your own bests
import { json, readSession } from '../lib/murder/util.mjs';
import { getDoc } from '../lib/murder/firestore.mjs';
import { currentChallenges, topCareers, topCases, topWeek } from '../lib/murder/game.mjs';

const pub = c => c && { id: c.id, type: c.type, title: c.title, blurb: c.blurb, code: c.code, seed: c.seed, era: c.era, diff: c.diff, mutators: c.mutators || [], attempts: c.attempts, startedAt: c.startedAt,
  // the case week's custom killer nickname and suspect names, so players see them too
  nick: c.nick || '', names: Array.isArray(c.names) ? c.names : [], sname: c.sname || '', srole: c.srole || 'innocent' };

export default async (req) => {
  try {
    const user = readSession(req);
    const cs = await currentChallenges(), wc = cs.case, wk = cs.career;
    const [careers, cases, weekCase, weekCareer, me, myCase, myCareer] = await Promise.all([
      topCareers(10), topCases(10), wc ? topWeek(wc.id, 10) : [], wk ? topWeek(wk.id, 10) : [],
      user ? getDoc(`mm_players/${user.id}`) : null,
      user && wc ? getDoc(`mm_challenges/${wc.id}/entries/${user.id}`) : null,
      user && wk ? getDoc(`mm_challenges/${wk.id}/entries/${user.id}`) : null,
    ]);
    const mine = e => e ? { score: e.score, attempts: e.attempts } : null;
    return json({
      challenges: { case: pub(wc), career: pub(wk) },
      careers, cases, weekCase, weekCareer,
      me: me ? { bestCareer: me.bestCareer || 0, bestCase: me.bestCase || 0, careers: me.careers || 0, cases: me.cases || 0 } : null,
      myWeek: { case: mine(myCase), career: mine(myCareer) },
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Leaderboard unavailable right now.' }, 503);
  }
};

export const config = { path: '/murder/api/board' };
