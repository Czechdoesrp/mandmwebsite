// GET /api/board            → all-time top 10 + current weekly challenge + its top 10 + your entries
import { json, readSession } from '../lib/neighbor/util.mjs';
import { getDoc } from '../lib/neighbor/firestore.mjs';
import { currentChallenge, topAllTime, topWeek } from '../lib/neighbor/game.mjs';

const slim = r => ({ uid: r.uid, name: r.name, avatar: r.avatar, score: r.best ? r.bestScore : r.score, ending: (r.best || r).ending, year: (r.best || r).year, age: (r.best || r).age, count: (r.best || r).count });

export default async (req) => {
  try {
    const user = readSession(req);
    const challenge = await currentChallenge();
    const [all, week, me, myWeek] = await Promise.all([
      topAllTime(10),
      challenge ? topWeek(challenge.id, 10) : [],
      user ? getDoc(`players/${user.id}`) : null,
      user && challenge ? getDoc(`challenges/${challenge.id}/entries/${user.id}`) : null,
    ]);
    return json({
      challenge: challenge && { id: challenge.id, title: challenge.title, blurb: challenge.blurb, seed: challenge.seed, mutators: challenge.mutators || [], attempts: challenge.attempts, startedAt: challenge.startedAt },
      all: all.map(slim), week: week.map(slim),
      me: me ? { best: me.bestScore, lives: me.lives } : null,
      myWeek: myWeek ? { score: myWeek.score, attempts: myWeek.attempts } : null,
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Leaderboard unavailable right now.' }, 503);
  }
};

export const config = { path: '/neighbor/api/board' };
