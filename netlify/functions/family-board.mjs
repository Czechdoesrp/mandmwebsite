// GET /family/api/board → all-time top 10 + current weekly challenge + its top 10 + your own entries
import { json, readSession } from '../lib/family/util.mjs';
import { getDoc } from '../lib/family/firestore.mjs';
import { currentChallenge, topAllTime, topWeek, ENDINGS } from '../lib/family/game.mjs';

const slim = r => { const b = r.best || r; return { uid: r.uid, name: r.name, avatar: r.avatar, score: r.best ? r.bestScore : r.score, fam: b.fam, city: b.city, cities: b.cities, bosses: b.bosses, ending: b.ending, endLabel: ENDINGS[b.ending] || '', year: b.year }; };

export default async (req) => {
  try {
    const user = readSession(req);
    const challenge = await currentChallenge();
    const [all, week, me, myWeek] = await Promise.all([
      topAllTime(10),
      challenge ? topWeek(challenge.id, 10) : [],
      user ? getDoc(`fb_players/${user.id}`) : null,
      user && challenge ? getDoc(`fb_challenges/${challenge.id}/entries/${user.id}`) : null,
    ]);
    return json({
      challenge: challenge && { id: challenge.id, title: challenge.title, blurb: challenge.blurb, seed: challenge.seed, mutators: challenge.mutators || [], city: challenge.city || '', bg: challenge.bg || '', attempts: challenge.attempts, startedAt: challenge.startedAt },
      all: all.filter(r => r.bestScore != null && r.bestScore >= 0).map(slim), week: week.map(slim),
      me: me && me.bestScore != null && me.bestScore >= 0 ? { best: me.bestScore, runs: me.runs } : null,
      myWeek: myWeek ? { score: myWeek.score, attempts: myWeek.attempts } : null,
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Leaderboard unavailable right now.' }, 503);
  }
};

export const config = { path: '/family/api/board' };
