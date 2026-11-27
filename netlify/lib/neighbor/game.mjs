// Server-side game rules: score checks, leaderboards, and weekly challenges (all stored in Firestore).
import { getDoc, setDoc, createDoc, topDocs } from './firestore.mjs';

// Must match the mutator ids in public/index.html.
export const MUTATORS = {
  nosy: ['Nosy Neighbors', 'Everyone at home notices things 50% faster.'],
  bornlate: ['Born Late', 'You turn 18 in 1975. DNA arrives while you’re in your thirties.'],
  smalltown: ['Small Town', 'No work trips. Every case is local.'],
  oldmoney: ['Old Money', 'You start with a $15,000 inheritance, but the need builds 20% faster.'],
  nocar: ['One Car Only', 'No second car and no cabin. Everyone knows what you drive.'],
  cleanhands: ['Clean Hands', 'No impulsive nights, unless the need forces you out.'],
  hardtimes: ['Hard Times', 'Pay is 30% lower and layoffs come twice as often.'],
  sharp: ['Sharp Detectives', 'Investigations move 30% faster.'],
  shortfuse: ['Short Fuse', 'The need builds 40% faster, but each night out eases it more.'],
  model: ['Model Citizen', 'Your standing grows twice as fast, and everyone starts out trusting you more.'],
  bornearly: ['Born Early', 'You turn 18 in 1940. Men are drafted in 1942, and forensics stay primitive for most of your life.'],
  modern: ['Modern Life', 'You turn 18 in 1995. Cameras, cell phones, and DNA follow you from day one.'],
  bigcity: ['Big City', 'Cases get lost in a busy police department, but nobody knows you, so your standing counts for half.'],
  college: ['College Town', 'You start out enrolled. Degree jobs open early, but a dorm roommate notices everything for four years.'],
  famname: ['Family Name', 'Everyone knows your family. Your standing starts high, but gossip at home spreads 25% faster.'],
  bigfamily: ['Big Family', 'You marry your high school sweetheart at 18, and three kids follow fast. Great cover, and a house that is never empty.'],
  loner: ['Loner', 'No friends, no hangouts, no social life. People notice the quiet one.'],
  social: ['Social Butterfly', 'Social scenes come twice as often and your regular spot covers you more, but friends notice when you go missing.'],
  inlaw: ['Nosy Mother-in-Law', 'Once you marry, your spouse’s mother is around every season, and she notices everything.'],
  obsessed: ['The Obsessed Detective', 'One detective makes you a life’s work. Your cases never go cold.'],
  copycat: ['Copycat', 'Someone in the next county is copying you. Sometimes it pulls detectives away, sometimes straight to you.'],
  tabloid: ['Tabloid Town', 'Every case is front-page news. Tips come in faster and the whole town talks.'],
  earlydna: ['Early DNA', 'Every forensic breakthrough arrives in your county 10 years early.'],
  papertrail: ['Paper Trail', 'Every purchase leaves a record. A second car or a cabin draws attention right away.'],
  slowburn: ['Slow Burn', 'The need builds half as fast, but every night out takes 40% more preparation.'],
  seasonal: ['Seasonal', 'The need only rises in fall and winter, and rises fast when it does.'],
  oneanddone: ['One and Done', 'Only your first five lives count toward your score. After that, the need goes quiet. Retiring free is the real test.'],
  inheritfight: ['Inheritance Fight', 'You start with a $15,000 inheritance, and a relative sues you for it within five years.'],
  gambler: ['Gambler', 'Poker, hold’em, and fantasy football come up more, and pay or cost twice as much.'],
  recession: ['Recession Baby', 'Houses cost half as much, but layoffs hit at the start of every decade.'],
  judge: ['Hanging Judge', 'If you’re caught, every conviction counts as two for your sentence, appeals, and parole.'],
  softprison: ['Soft Prison', 'If you’re caught, you start in medium security and parole comes five years sooner.'],
  notorious: ['Notorious', 'If you’re caught, book deals, TV, documentaries, and fan mail come twice as often.'],
  quiet: ['Quiet Life', 'Net worth counts double toward your score, and each life counts half.'],
  abolition: ['Abolition State', 'Your state has no death penalty. However many cases they tie to you, the worst you face is life in prison.'],
  double: ['Double or Nothing', 'Retire or die free and your score doubles. Get caught and it’s zero.'],
};
export const MUTATOR_NAMES = Object.fromEntries(Object.entries(MUTATORS).map(([k, v]) => [k, v[0]]));
export const mutatorLines = ids => (ids || []).filter(m => MUTATORS[m]).map(m => `• **${MUTATORS[m][0]}**: ${MUTATORS[m][1]}`).join('\n') || '• No mutators: the same ordinary life for everyone.';
export const ENDINGS = { prison: 'Prison', retire: 'Retired', death: 'Died' };

/** Recompute the score from its parts so a typed-in total can't be faked, and reject impossible lives. */
export function checkLife(e, mutators) {
  const mods = new Set(Array.isArray(mutators) ? mutators : []);
  const n = k => (typeof e[k] === 'number' && Number.isFinite(e[k]) ? e[k] : NaN);
  const count = n('count'), worth = n('worth'), age = n('age'), year = n('year'), score = n('score');
  if (!ENDINGS[e.ending]) return 'Unknown ending.';
  if ([count, worth, age, year, score].some(Number.isNaN)) return 'Missing numbers.';
  if (!Number.isInteger(count) || count < 0 || count > (age - 18) * 4 + 8) return 'That count isn’t possible for that age.';
  if (age < 18 || age > 115 || year < 1940 || year > 2120) return 'Age or year out of range.';
  if (worth < 0 || worth > 5e8) return 'Net worth out of range.';
  // Same formula as scoreIt() in the game, including the score-changing mutators.
  const quiet = mods.has('quiet'), dbl = mods.has('double');
  const counted = mods.has('oneanddone') ? Math.min(count, 5) : count;
  const pts = Math.round(counted * 2500 * (quiet ? 0.5 : 1)) + Math.round(worth / 200) * (quiet ? 2 : 1) + (age - 18) * 40;
  const mult = e.ending === 'prison' ? (dbl ? 0 : 0.25) : (dbl ? 2 : 1);
  const expect = Math.round(pts * mult);
  if (Math.abs(expect - score) > 6) return 'Score doesn’t add up.';
  if (typeof e.lifeId !== 'string' || !/^[a-z0-9]{6,32}$/.test(e.lifeId)) return 'Bad life id.';
  return null;
}

export async function currentChallenge() {
  const meta = await getDoc('meta/current');
  if (!meta || !meta.challengeId) return null;
  const c = await getDoc(`challenges/${meta.challengeId}`);
  return c && c.active ? c : null;
}

export function sameChallenge(c, sent) {
  if (!c || !sent) return false;
  const a = [...(c.mutators || [])].sort().join(','), b = [...(sent.mutators || [])].sort().join(',');
  return c.id === sent.id && Number(c.seed) === Number(sent.seed) && a === b;
}

/** Save a finished life. Returns { duplicate, newBest, weekly: {rank?, newBest, blocked} } */
export async function recordLife(user, life, challenge) {
  const row = {
    uid: user.id, name: user.name, avatar: user.avatar, score: life.score, count: life.count, worth: Math.round(life.worth),
    ending: life.ending, year: life.year, age: life.age, headline: String(life.headline || '').slice(0, 120),
    challengeId: challenge ? challenge.id : null, at: new Date().toISOString(),
  };
  const fresh = await createDoc('lives', `${user.id}_${life.lifeId}`, row);
  if (!fresh) return { duplicate: true };

  const p = (await getDoc(`players/${user.id}`)) || { uid: user.id, bestScore: -1, lives: 0 };
  const newBest = life.score > (p.bestScore ?? -1);
  await setDoc(`players/${user.id}`, {
    uid: user.id, name: user.name, avatar: user.avatar, lives: (p.lives || 0) + 1,
    bestScore: newBest ? life.score : p.bestScore, best: newBest ? row : p.best,
  });

  let weekly = null;
  if (challenge) {
    const path = `challenges/${challenge.id}/entries/${user.id}`;
    const prev = await getDoc(path);
    if (prev && challenge.attempts === 'one') {
      weekly = { blocked: true };
    } else {
      const better = !prev || life.score > prev.score;
      await setDoc(path, better ? { ...row, attempts: (prev?.attempts || 0) + 1 } : { ...prev, attempts: (prev.attempts || 0) + 1 });
      weekly = { newBest: better };
    }
  }
  return { duplicate: false, newBest, weekly };
}

export const topAllTime = (n = 10) => topDocs('', 'players', 'bestScore', n);
export const topWeek = (id, n = 10) => topDocs(`challenges/${id}`, 'entries', 'score', n);
