// Server-side rules: result checks, careers, leaderboards and the Case of the Week (all in Firestore, prefixed coc_).
// Every case is rebuilt here from its number with the same generator the game uses (gen.mjs),
// so the server knows who the killer really was and how the scene was really staged.
import { getDoc, setDoc, createDoc, topDocs } from './firestore.mjs';
import { gen, genOpts, careerStep, rankOf, RANKS, MUTS } from './gen.mjs';

export { MUTS, RANKS, rankOf, gen, genOpts };
const isInt = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
const sameSet = (a, b) => [...(a || [])].sort().join(',') === [...(b || [])].sort().join(',');
export const mutNames = m => (m || []).filter(x => MUTS[x]).map(x => MUTS[x].name).join(' + ');
export const mutatorLines = m => (m || []).filter(x => MUTS[x]).map(x => `• **${MUTS[x].name}**: ${MUTS[x].blurb}`).join('\n') || '• No mutators.';
export const fmt = n => Number(n || 0).toLocaleString('en-US');
export const rankName = rep => RANKS[rankOf(rep || 0)][0];

/** What happened, in a few words, without naming the killer. */
export function outcome(e, C) {
  if (e.accused === C.k) return e.parts.ver === 20 ? (e.confessed ? 'Confession and conviction' : 'Conviction') : 'Right suspect, acquitted';
  return e.guilty ? 'Wrongful conviction' : 'Wrong suspect';
}

/**
 * Check a finished case against the case rebuilt from its number.
 * player = the stored player (its career decides rank and nemesis for regular cases).
 */
export function checkEntry(e, player) {
  if (!e || typeof e !== 'object') return { error: 'Bad request.' };
  if (typeof e.rid !== 'string' || !/^[a-z0-9]{6,32}$/.test(e.rid)) return { error: 'Bad result id.' };
  if (!isInt(e.seed, 1, 4294967295)) return { error: 'Bad case number.' };
  const muts = Array.isArray(e.muts) ? e.muts : null;
  if (!muts || muts.length > 3 || muts.some(m => typeof m !== 'string' || !MUTS[m])) return { error: 'Bad mutators.' };
  const week = !!e.week;
  if (!week && muts.length) return { error: 'Mutators only apply to the Case of the Week.' };
  const opts = genOpts(week, muts, (player && player.career) || {});
  if (!week && e.rank !== opts.rank) return { error: 'Your career changed while you were playing (another tab?), so this result couldn’t be checked.' };
  const C = gen(e.seed, opts);
  if (!!C.nem !== !!e.nem) return { error: 'Your career changed while you were playing (another tab?), so this result couldn’t be checked.' };
  if (!isInt(e.accused, 0, 3)) return { error: 'Bad suspect.' };
  if (!['none', 'burglary', 'suicide', 'accident'].includes(e.stage)) return { error: 'Bad staging answer.' };
  if (typeof e.guilty !== 'boolean' || typeof e.confessed !== 'boolean' || !isInt(e.jury, 0, 100) || !isInt(e.deds, 0, 6)) return { error: 'Bad trial.' };
  const p = e.parts || {}, right = e.accused === C.k;
  if (p.sus !== (right ? 25 : 0)) return { error: 'Suspect points don’t add up.' };
  if (p.st !== (e.stage === C.stageAns ? 10 : 0)) return { error: 'Staging points don’t add up.' };
  if (![0, 20].includes(p.ver) || (p.ver === 20) !== (right && e.guilty)) return { error: 'Conviction points don’t add up.' };
  if (e.confessed && !right) return { error: 'Bad confession.' };
  if (!isInt(p.tl, 0, 15) || !isInt(p.sp, 0, 15) || p.ded !== Math.min(15, e.deds * 5)) return { error: 'Score parts out of range.' };
  if (!isInt(p.strk, -300, 0) || p.strk % 3 !== 0) return { error: 'Bad strikes.' };
  if (e.total !== Math.max(0, p.sus + p.ver + p.st + p.tl + p.ded + p.sp + p.strk)) return { error: 'Score doesn’t add up.' };
  if (typeof e.headline !== 'string' || e.headline.length > 120 || typeof e.deck !== 'string' || e.deck.length > 200) return { error: 'Bad text.' };
  return { C, win: right && p.ver === 20 };
}

/* ---------- Case of the Week ---------- */
export async function currentWeek() {
  const meta = (await getDoc('coc_meta/current')) || {};
  if (!meta.week) return null;
  const c = await getDoc(`coc_challenges/${meta.week}`);
  return c && c.active ? c : null;
}
export const setCurrent = id => setDoc('coc_meta/current', { week: id });
export const sameWeek = (c, e) => !!(c && e && e.week && e.week.id === c.id && e.seed === c.seed && sameSet(e.muts, c.mutators));
export const weekLine = c => `Case of the Week: everyone works case #${c.seed} under Rookie rules${c.mutators && c.mutators.length ? ` with ${mutNames(c.mutators)}` : ''}.`;

/** Save a finished, checked result. Updates the career for regular cases. */
export async function recordResult(user, e, C, win, challenge) {
  const row = { uid: user.id, name: user.name, avatar: user.avatar, score: e.total, seed: e.seed, week: challenge ? challenge.id : null,
    outcome: outcome(e, C), detail: `${C.sc.label} · ${outcome(e, C).toLowerCase()}`, at: new Date().toISOString() };
  // Regular cases count once per case number, so the same finished case can't be sent twice for rep.
  const fresh = await createDoc('coc_results', e.week ? `${user.id}_${e.rid}` : `${user.id}_s${e.seed}`, row);
  if (!fresh) return { duplicate: true };

  const p = (await getDoc(`coc_players/${user.id}`)) || { uid: user.id, cases: 0 };
  const newBest = !(p.bestCase >= e.total);
  const next = { ...p, uid: user.id, name: user.name, avatar: user.avatar, cases: (p.cases || 0) + 1, ...(newBest ? { bestCase: e.total, bestCaseRow: row } : {}) };
  let career = null, step = null;
  if (!e.week) {
    step = careerStep(p.career || {}, e.total, win, e.guilty, C);
    career = step.car;
    next.career = career; next.rep = career.rep; next.wins = career.wins;
  }
  await setDoc(`coc_players/${user.id}`, next);

  let weekly = null;
  if (challenge) {
    const path = `coc_challenges/${challenge.id}/entries/${user.id}`;
    const prev = await getDoc(path);
    if (prev && challenge.attempts === 'one') weekly = { blocked: true };
    else {
      const better = !prev || e.total > prev.score;
      await setDoc(path, better ? { ...row, attempts: (prev?.attempts || 0) + 1 } : { ...prev, attempts: (prev.attempts || 0) + 1 });
      weekly = { newBest: better };
    }
  }
  return { duplicate: false, newBest, weekly, career, step };
}

const slim = r => r && ({ uid: r.uid, name: r.name, avatar: r.avatar, score: r.score, detail: r.detail || '', attempts: r.attempts });
export const topCases = async (n = 10) => (await topDocs('', 'coc_players', 'bestCase', n)).filter(p => p.bestCaseRow).map(p => slim({ ...p.bestCaseRow, name: p.name, avatar: p.avatar, uid: p.uid }));
export const topCareers = async (n = 10) => (await topDocs('', 'coc_players', 'rep', n)).map(p => slim({ uid: p.uid, name: p.name, avatar: p.avatar, score: p.rep, detail: `${rankName(p.rep)} · ${p.wins || 0} convictions in ${p.cases || 0} cases` }));
export const topWeek = async (id, n = 10) => (await topDocs(`coc_challenges/${id}`, 'entries', 'score', n)).map(slim);
