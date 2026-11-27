// Server-side game rules: result checks, leaderboards, and weekly challenges (all stored in Firestore).
// Cases are rebuilt here from their codes with the same generator the game uses (gen.mjs),
// so a claimed arrest is checked against who the killer really was and when they really struck.
import { getDoc, setDoc, createDoc, topDocs } from './firestore.mjs';
import { generate, applyCaseMuts, caseMuts, caseScore, ptsFor, attacksBy, caseCode, careerCaseSeed, trialVerdict, trialRep, MUTS, DMAX, ERA_YEARS, RANKS } from './gen.mjs';

export { MUTS, ERA_YEARS, generate, applyCaseMuts, caseMuts };
export const DIFFN = ['Standard', 'Hard', 'Nightmare'];
export const RANKN = RANKS.map(r => r[0]);
export const ENDN = { retire: 'Retired', quit: 'Retired early', fired: 'Fired', died: 'Died', killed: 'Killed on duty' };
export const HOWN = { win: 'Caught', act: 'Caught in the act', wrong: 'Wrong arrest', six: 'Got away', panic: 'Taken off the case' };
export const mutatorLines = ids => (ids || []).filter(m => MUTS[m]).map(m => `• **${MUTS[m].name}**: ${MUTS[m].blurb}`).join('\n') || '• No mutators.';
const isInt = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const okMuts = m => Array.isArray(m) && m.length <= 8 && m.every(x => typeof x === 'string' && MUTS[x]);
const sameSet = (a, b) => [...(a || [])].sort().join(',') === [...(b || [])].sort().join(',');
export const buildCase = (code, muts) => applyCaseMuts(generate(parseInt(code, 36)), caseMuts(muts));

/** Check one case result against the case rebuilt from its code. Returns { error } or { C }. */
export function checkCaseRun(c, diff, muts, expectCode) {
  if (!c || typeof c !== 'object') return { error: 'Missing case.' };
  if (typeof c.code !== 'string' || !/^[0-9A-Z]{1,7}$/.test(c.code) || parseInt(c.code, 36) > 4294967295) return { error: 'Bad case code.' };
  if (expectCode && c.code !== expectCode) return { error: 'A case doesn’t belong to this career.' };
  if (!HOWN[c.how]) return { error: 'Unknown case result.' };
  if (!isInt(c.day, 1, 200) || !isInt(c.dead, 2, DMAX[diff]) || !isInt(c.saved, 0, 7)) return { error: 'Case numbers out of range.' };
  const C = buildCase(c.code, muts);
  const killer = C.suspects.findIndex(s => s.killer);
  let attacks = attacksBy(C, c.day);
  if (c.how === 'act') { if (attacks < 3) return { error: 'That arrest doesn’t match the killer’s schedule.' }; attacks -= 1; }
  if (c.dead + c.saved !== attacks) return { error: 'That result doesn’t match the killer’s schedule.' };
  if ((c.how === 'win' || c.how === 'act') && c.i !== killer) return { error: 'That suspect wasn’t the killer.' };
  if (c.how === 'wrong' && (!isInt(c.i, 0, 11) || c.i === killer)) return { error: 'Bad arrest.' };
  if (c.how === 'six' ? c.dead !== DMAX[diff] : c.dead >= DMAX[diff]) return { error: 'That result doesn’t add up.' };
  if (c.ev != null && (!isInt(c.ev, 0, 80) || (c.how !== 'win' && c.how !== 'act'))) return { error: 'Bad trial.' };
  return { C, v: c.ev == null ? null : trialVerdict(c.how, c.ev, parseInt(c.code, 36), diff, caseMuts(muts)) };
}

/** A single case. Recomputes the score so a typed-in total can't be faked. */
export function checkCase(e) {
  if (!e || typeof e !== 'object') return { error: 'Bad request.' };
  if (typeof e.rid !== 'string' || !/^[a-z0-9]{6,32}$/.test(e.rid)) return { error: 'Bad result id.' };
  if (!isInt(e.diff, 0, 2) || !okMuts(e.muts) || e.muts.some(m => MUTS[m].scope !== 'case')) return { error: 'Bad settings.' };
  const r = checkCaseRun(e, e.diff, e.muts);
  if (r.error) return r;
  // the trial verdict is rebuilt from the evidence strength and the case's own defense attorney
  if (e.score !== caseScore(e.how, e.dead, e.saved, e.diff, e.day, r.v, e.muts)) return { error: 'Score doesn’t add up.' };
  return r;
}

/** A whole career. Every case must come from the career's seed and match its killer's schedule. */
export function checkCareer(e) {
  if (!e || typeof e !== 'object') return 'Bad request.';
  if (typeof e.rid !== 'string' || !/^[a-z0-9]{6,32}$/.test(e.rid)) return 'Bad result id.';
  if (!isInt(e.seed, 0, 4294967295) || !isInt(e.era, 0, 2) || !isInt(e.diff, 0, 2) || !okMuts(e.muts)) return 'Bad settings.';
  if (!ENDN[e.kind]) return 'Unknown ending.';
  const startAge = e.muts.includes('oldguard') ? 40 : 28, yrs = e.year - e.start;
  if (e.start !== ERA_YEARS[e.era] || !isInt(e.year, e.start, e.start + 40) || e.age !== startAge + yrs || e.age > 60) return 'Age or year out of range.';
  // Mandatory retirement after 25 years or at 60, whichever comes first. Early retirement after 20 years or from 50.
  // (Careers started before the 25-year rule may run past 25 years and retire at their next year.)
  if (e.kind === 'retire' && !(yrs >= 25 || e.age === 60)) return 'Retirement comes after 25 years.';
  if (e.kind === 'quit' && !(yrs >= 20 || e.age >= 50)) return 'Early retirement starts after 20 years.';
  if (!isInt(e.rank, 0, 4) || e.rank > yrs) return 'Rank out of range.';
  const p = e.parts || {};
  if (!isInt(p.cases, 0, 1e7) || p.years !== yrs * 40 || p.rank !== e.rank * 500 || !isInt(p.home, 0, 2250) || (e.kind === 'fired' && p.home !== 0)) return 'Score parts don’t add up.';
  const mult = e.kind === 'fired' ? 0.6 : 1;
  if (e.mult !== mult || e.total !== Math.round((p.cases + p.years + p.rank + p.home) * mult)) return 'Score doesn’t add up.';
  if (!Array.isArray(e.cases) || e.cases.length > 2 + Math.floor(yrs / 3)) return 'Too many cases for that career.';
  let best = 0, lates = 0;
  for (let n = 0; n < e.cases.length; n++) {
    const c = e.cases[n];
    if (!c || c.n !== n + 1) return 'Cases out of order.';
    const r = checkCaseRun(c, e.diff, e.muts, caseCode(careerCaseSeed(e.seed, n + 1)));
    if (r.error) return r.error;
    if (c.pts !== ptsFor(c.how, c.dead, c.saved, e.diff)) return 'A case score doesn’t add up.';
    if ((c.v || null) !== (r.v || null)) return 'A verdict doesn’t add up.';
    if (c.late && (c.how === 'win' || c.how === 'act') && c.v !== 'n') return 'Bad cold case.';
    if (c.late) lates++;
    best += Math.max(0, c.pts) + Math.max(0, trialRep(r.v, e.diff, caseMuts(e.muts)));
  }
  // Career points also come from overtime and life events, but there's a ceiling on how many.
  // Cold Case Squad makes every closed cold case worth 1,200 and adds five old files; Nemesis Year adds one returning killer.
  const lateVal = e.muts.includes('coldsquad') ? 1200 : 800;
  const olds = (e.muts.includes('coldsquad') ? 5 * 1200 : 0) + (e.muts.includes('nemyear') ? 800 : 0);
  if (p.cases > best + lates * lateVal + olds + (yrs + 1) * 700) return 'Career points out of range.';
  if (typeof e.name !== 'string' || e.name.length > 40 || typeof e.headline !== 'string' || e.headline.length > 120) return 'Bad text.';
  return null;
}

/** The running Case of the Week and Career of the Week. They run side by side, one of each. */
export async function currentChallenges() {
  const meta = (await getDoc('mm_meta/current')) || {};
  const ids = { case: meta.case || null, career: meta.career || null };
  if (meta.challengeId) { const old = await getDoc(`mm_challenges/${meta.challengeId}`); if (old && old.active && !ids[old.type]) ids[old.type] = old.id; }
  const out = { case: null, career: null };
  for (const t of ['case', 'career']) if (ids[t]) { const c = await getDoc(`mm_challenges/${ids[t]}`); out[t] = c && c.active ? c : null; }
  return out;
}
export const currentChallenge = async type => (await currentChallenges())[type] || null;
/** Point one slot at a challenge (or null) and leave the other slot alone. */
export async function setCurrent(type, id) {
  const cur = await currentChallenges();
  await setDoc('mm_meta/current', { case: type === 'case' ? id : cur.case ? cur.case.id : null, career: type === 'career' ? id : cur.career ? cur.career.id : null });
}

export function sameChallenge(c, kind, e) {
  if (!c || !e || !e.challenge || e.challenge.id !== c.id || c.type !== kind) return false;
  if (kind === 'case') return e.code === c.code && e.diff === c.diff && sameSet(e.muts, (c.mutators || []).filter(m => MUTS[m] && MUTS[m].scope === 'case'));
  return Number(e.seed) === Number(c.seed) && e.era === c.era && e.diff === c.diff && sameSet(e.muts, c.mutators);
}

/** Save a finished result. Returns { duplicate, newBest, weekly: {newBest, blocked} } */
export async function recordResult(user, kind, e, row, challenge) {
  const base = { uid: user.id, name: user.name, avatar: user.avatar, kind, ...row, challengeId: challenge ? challenge.id : null, at: new Date().toISOString() };
  const fresh = await createDoc('mm_results', `${user.id}_${e.rid}`, base);
  if (!fresh) return { duplicate: true };

  const p = (await getDoc(`mm_players/${user.id}`)) || { uid: user.id, careers: 0, cases: 0 };
  const bestKey = kind === 'career' ? 'bestCareer' : 'bestCase', rowKey = bestKey + 'Row', countKey = kind === 'career' ? 'careers' : 'cases';
  const newBest = !(p[bestKey] >= row.score);
  await setDoc(`mm_players/${user.id}`, {
    ...p, uid: user.id, name: user.name, avatar: user.avatar, [countKey]: (p[countKey] || 0) + 1,
    ...(newBest ? { [bestKey]: row.score, [rowKey]: base } : {}),
  });

  let weekly = null;
  if (challenge) {
    const path = `mm_challenges/${challenge.id}/entries/${user.id}`;
    const prev = await getDoc(path);
    if (prev && challenge.attempts === 'one') weekly = { blocked: true };
    else {
      const better = !prev || row.score > prev.score;
      await setDoc(path, better ? { ...base, attempts: (prev?.attempts || 0) + 1 } : { ...prev, attempts: (prev.attempts || 0) + 1 });
      weekly = { newBest: better };
    }
  }
  return { duplicate: false, newBest, weekly };
}

const slim = r => r && ({ uid: r.uid, name: r.name, avatar: r.avatar, score: r.score, detail: r.detail || '', attempts: r.attempts });
export const topCareers = async (n = 10) => (await topDocs('', 'mm_players', 'bestCareer', n)).map(p => slim({ ...p.bestCareerRow, name: p.name, avatar: p.avatar, uid: p.uid }));
export const topCases = async (n = 10) => (await topDocs('', 'mm_players', 'bestCase', n)).map(p => slim({ ...p.bestCaseRow, name: p.name, avatar: p.avatar, uid: p.uid }));
export const topWeek = async (id, n = 10) => (await topDocs(`mm_challenges/${id}`, 'entries', 'score', n)).map(slim);
export const fmt = n => Number(n || 0).toLocaleString('en-US');
export const challengeLine = c => c.type === 'career'
  ? `Career of the week: everyone joins the force in ${ERA_YEARS[c.era]} on ${DIFFN[c.diff]} and gets the same killers in the same order (seed ${c.seed}).`
  : `Case of the week: everyone hunts the same killer (case ${c.code}) on ${DIFFN[c.diff]}.`;
