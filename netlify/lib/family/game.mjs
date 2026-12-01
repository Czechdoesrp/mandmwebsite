// Server-side rules for Family Business: score checks, leaderboards and weekly challenges (Firestore, fb_* collections).
import { getDoc, setDoc, createDoc, topDocs } from './firestore.mjs';

// Must match MUTS in public/family/index.html.
export const MUTATORS = {
  hardline: ['Hardline Feds', 'The federal file grows 50% faster.'],
  cheapcops: ['Cops for Sale', 'Every payoff, the detective and the FBI agent cost half.'],
  honest: ['Honest Department', 'The detective and the precinct captain can’t be bought.'],
  feud: ['Blood Feud', 'Both rival families start at war with you, with half again as many men.'],
  boom: ['Boomtown', 'Rackets earn 30% more, but rival families grow twice as fast.'],
  late: ['Late Start', 'You take over in 1965 at age 40, with more money, and the state lottery already eating the numbers game.'],
  young: ['Young Blood', 'You start at 20 with six hungry guys and barely any money.'],
  broke: ['Shoestring', 'You start with $500 and no clean money at all.'],
  judge: ['Hanging Judge', 'Every prison sentence is doubled.'],
  reform: ['Reform Town', 'A reform mayor is already in office, and machine candidates are 20% less likely to win.'],
  rats: ['Rat Problem', 'Men turn informant twice as often.'],
  oath: ['Blood Oath', 'Your crew starts fiercely loyal and rarely talks, but recruits cost double.'],
  nofronts: ['No Fronts', 'You can’t buy legit businesses. Every dollar stays dirty.'],
  onegen: ['One Boss', 'No succession. The family ends with you.'],
  empire: ['Empire Run', 'Each extra city you hold is worth 10,000 points instead of 5,000.'],
  double: ['Double or Nothing', 'Retire, die of old age or take the country and that boss scores double. Any other ending scores zero.'],
};
export const MUTATOR_NAMES = Object.fromEntries(Object.entries(MUTATORS).map(([k, v]) => [k, v[0]]));
export const GROUPS = { late: 'start', young: 'start' };
export const mutatorLines = ids => (ids || []).filter(m => MUTATORS[m]).map(m => `• **${MUTATORS[m][0]}**: ${MUTATORS[m][1]}`).join('\n') || '• No special rules: the same city and the same dice for everyone.';
export const CITIES = { chi: 'Chicago', nyc: 'New York', phl: 'Philadelphia', lv: 'Las Vegas', nola: 'New Orleans', det: 'Detroit' };
export const BACKGROUNDS = { boxer: 'Ex-prizefighter', acct: 'Bookkeeper', heir: 'Bootlegger’s son', cop: 'Crooked ex-cop' };
export const ENDINGS = { empire: 'Ran the country', convicted: 'Convicted', killed: 'Killed', natural: 'Died of natural causes', retired: 'Retired', busted: 'Pushed out', overthrown: 'Overthrown' };
const BASE = { empire: 1.6, convicted: 0.35, killed: 0.6, natural: 1, retired: 1.3, busted: 0.4, overthrown: 0.5 };
const GOOD = new Set(['retired', 'natural', 'empire']);
const RECORDS = [1, 0.8, 0.6, 0.4];

/** Recompute every boss's score from its parts (same formula as end() in the game) and reject impossible families. */
export function checkRun(r, mutators) {
  const mods = new Set(Array.isArray(mutators) ? mutators : []);
  const num = v => typeof v === 'number' && Number.isFinite(v);
  if (typeof r.runId !== 'string' || !/^[a-z0-9]{6,32}$/.test(r.runId)) return 'Bad run id.';
  if (!Array.isArray(r.bosses) || !r.bosses.length || r.bosses.length > 40) return 'That family doesn’t add up.';
  if (mods.has('onegen') && r.bosses.length > 1) return 'This week allows only one boss.';
  if (!ENDINGS[r.ending] || r.ending !== r.bosses[r.bosses.length - 1].kind) return 'Unknown ending.';
  if (![r.score, r.year, r.cities].every(num)) return 'Missing numbers.';
  // The game ends in 2000. Older copies of the page let families run past it, so allow a margin for those saved runs.
  if (r.year < 1950 || r.year > 2100) return 'Year out of range.';
  if (!Number.isInteger(r.cities) || r.cities < 1 || r.cities > 6) return 'City count out of range.';
  let total = 0;
  for (const b of r.bosses) {
    if (!b || !BASE[b.kind]) return 'Unknown ending.';
    if (!['raw', 'start', 'mult', 'rec', 'score', 'years'].every(k => num(b[k]))) return 'Missing numbers.';
    if (b.raw < 0 || b.raw > 5e6 || b.start < 0 || b.start > 5e6 || b.years < 0 || b.years > 60) return 'Numbers out of range.';
    if (!RECORDS.some(x => Math.abs(x - b.rec) < 1e-9)) return 'Score doesn’t add up.';
    const mult = BASE[b.kind] * (mods.has('double') ? (GOOD.has(b.kind) ? 2 : 0) : 1);
    if (Math.abs(mult - b.mult) > 1e-9) return 'Score doesn’t add up.';
    const expect = Math.max(0, Math.round((b.raw - b.start) * mult * b.rec));
    if (Math.abs(expect - b.score) > 2) return 'Score doesn’t add up.';
    total += b.score;
  }
  if (Math.abs(total - r.score) > 2) return 'Score doesn’t add up.';
  return null;
}

export async function currentChallenge() {
  const meta = await getDoc('fb_meta/current');
  if (!meta || !meta.challengeId) return null;
  const c = await getDoc(`fb_challenges/${meta.challengeId}`);
  return c && c.active ? c : null;
}

export function sameChallenge(c, sent) {
  if (!c || !sent) return false;
  const a = [...(c.mutators || [])].sort().join(','), b = [...(sent.mutators || [])].sort().join(',');
  return c.id === sent.id && Number(c.seed) === Number(sent.seed) && a === b && (c.city || '') === (sent.city || '') && (c.bg || '') === (sent.bg || '');
}

/** Save a finished family. Returns { duplicate, newBest, weekly: { newBest } | { blocked } | null }. */
export async function recordRun(user, run, challenge) {
  const row = {
    uid: user.id, name: user.name, avatar: user.avatar, score: run.score, fam: String(run.fam || '').slice(0, 40),
    city: String(run.city || '').slice(0, 30), cities: run.cities, ending: run.ending, year: run.year, bosses: run.bosses.length,
    headline: String(run.headline || '').slice(0, 120), challengeId: challenge ? challenge.id : null, at: new Date().toISOString(),
  };
  const fresh = await createDoc('fb_runs', `${user.id}_${run.runId}`, row);
  if (!fresh) return { duplicate: true };

  const p = (await getDoc(`fb_players/${user.id}`)) || { uid: user.id, bestScore: -1, runs: 0 };
  const newBest = run.score > (p.bestScore ?? -1);
  await setDoc(`fb_players/${user.id}`, {
    uid: user.id, name: user.name, avatar: user.avatar, runs: (p.runs || 0) + 1,
    bestScore: newBest ? run.score : p.bestScore, best: newBest ? row : p.best,
  });

  let weekly = null;
  if (challenge) {
    const path = `fb_challenges/${challenge.id}/entries/${user.id}`;
    const prev = await getDoc(path);
    if (prev && challenge.attempts === 'one') weekly = { blocked: true };
    else {
      const better = !prev || run.score > prev.score;
      await setDoc(path, better ? { ...row, attempts: (prev?.attempts || 0) + 1 } : { ...prev, attempts: (prev.attempts || 0) + 1 });
      weekly = { newBest: better };
    }
  }
  return { duplicate: false, newBest, weekly };
}

export const topAllTime = (n = 10) => topDocs('', 'fb_players', 'bestScore', n);
export const topWeek = (id, n = 10) => topDocs(`fb_challenges/${id}`, 'entries', 'score', n);
/** Close a challenge for good. (No weekly badges in Family Business yet.) */
export async function closeChallenge(c) {
  if (!c || c.finalized) return;
  await setDoc(`fb_challenges/${c.id}`, { ...c, active: false, finalized: true, endedAt: c.endedAt || new Date().toISOString() });
}
