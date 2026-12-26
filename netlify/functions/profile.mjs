// GET /api/profile → the logged-in player's achievements across every game, for beyondthealibi.com/profile.
// Login is the site-wide Discord login (/api/auth/login?next=/profile). Read-only: each game still saves its own results.
import { json, readSession, adminIds } from '../lib/shared/util.mjs';
import { getDoc, listDocs } from '../lib/shared/firestore.mjs';
import { BADGES as MM_BADGES, BTIER } from '../lib/murder/gen.mjs';
import { BADGES as NQN_BADGES } from '../lib/neighbor/badges.mjs';
import { rankName } from '../lib/custody/game.mjs';

const safe = p => p.catch(e => { console.error('profile', e.message); return null; });
const rarity = (n, players) => (players ? Math.max(1, Math.round((100 * (n || 0)) / players)) : null);

function murder(p, meta) {
  const have = (p && p.badges) || {}, counts = (meta && meta.counts) || {}, players = (meta && meta.players) || 0;
  return {
    played: !!p,
    stats: p ? [
      ['Cases closed', p.cases || 0], ['Careers', p.careers || 0], ['Killers convicted', p.collars || 0],
      ['Best case', p.bestCase ?? null], ['Best career', p.bestCareer ?? null], ['Weekly podiums', p.podiums || 0],
    ] : [],
    badges: MM_BADGES.map(b => ({ id: b.id, name: b.name, how: b.hidden && !have[b.id] ? 'Secret badge' : b.how, tier: b.tier, at: have[b.id] || null, pct: rarity(counts[b.id], players) })),
  };
}

function neighbor(p, b, stats) {
  const have = (b && b.have) || {}, counts = (stats && stats.counts) || {}, players = (stats && stats.players) || 0;
  const best = (p && p.best) || null;
  return {
    played: !!(p || b),
    stats: p ? [
      ['Lives lived', p.lives || 0], ['Best score', p.bestScore >= 0 ? p.bestScore : null],
      ['Best life', best ? `${best.count || 0} case${best.count === 1 ? '' : 's'}, ${best.ending === 'prison' ? 'ended in prison' : 'finished free'}${best.age ? ` at ${best.age}` : ''}` : null],
    ] : [],
    badges: Object.entries(NQN_BADGES).map(([id, [name, tier, how]]) => ({ id, name, how, tier, at: have[id] || null, pct: rarity(counts[id], players) })),
  };
}

function custody(p) {
  const car = (p && p.career) || {};
  return {
    played: !!p,
    stats: p ? [
      ['Rank', rankName(p.rep || 0)], ['Reputation', p.rep || 0], ['Cases worked', p.cases || 0],
      ['Convictions', p.wins || 0], ['Best case', p.bestCase ?? null], ['Current streak', car.streak || 0],
    ] : [],
    badges: [],
  };
}

function family(p) {
  const best = (p && p.best) || null;
  return {
    played: !!p,
    stats: p ? [
      ['Families run', p.runs || 0], ['Best score', p.bestScore >= 0 ? p.bestScore : null],
      ['Best family', best ? `${best.fam || 'Your family'}${best.city ? `, ${best.city}` : ''}${best.year ? ` (${best.year})` : ''}` : null],
    ] : [],
    badges: [],
  };
}

function deaddrop(p, badgeDocs, caseDocs) {
  const solves = (p && p.solves) || {};
  const cases = Object.fromEntries(caseDocs.map(d => [d.id, d.data]));
  const badges = badgeDocs
    .filter(d => d.data && d.data.image && cases[d.id] && cases[d.id].status === 'published')
    .filter(d => solves[d.id] || !cases[d.id].closed) // a closed case's badge can't be earned any more
    .map(d => {
      const s = solves[d.id];
      return { id: d.id, name: d.data.name || cases[d.id].title, how: d.data.desc || `Close the case: ${cases[d.id].title || ''}`, image: d.data.image, at: s ? s.at : null, rank: s ? s.rank : null, score: s ? s.score : null };
    });
  const solved = Object.keys(solves).filter(id => cases[id]);
  return {
    played: solved.length > 0,
    stats: solved.length ? [['Cases closed', solved.length], ['Best rank', bestRank(solves)]] : [],
    badges,
    closed: solved.map(id => ({ id, title: cases[id].title || id, number: cases[id].number || '', ...solves[id], hasBadge: badges.some(b => b.id === id) })),
  };
}
const ORDER = ['Chief of Detectives', 'Lead Investigator', 'Detective', 'Junior Detective', 'Rookie'];
function bestRank(solves) {
  const r = Object.values(solves).map(s => s.rank).filter(x => ORDER.includes(x)).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  return r[0] || null;
}

export default async (req) => {
  const user = readSession(req);
  if (!user) return json({ user: null });
  const id = user.id;
  try {
    const [mm, mmMeta, nqn, nqnB, nqnStats, coc, fb, dd, ddBadges, ddCases] = await Promise.all([
      safe(getDoc(`mm_players/${id}`)), safe(getDoc('mm_meta/badges')),
      safe(getDoc(`players/${id}`)), safe(getDoc(`badges/${id}`)), safe(getDoc('stats/badges')),
      safe(getDoc(`coc_players/${id}`)), safe(getDoc(`fb_players/${id}`)),
      safe(getDoc(`dd_players/${id}`)), safe(listDocs('', 'dd_badges')).then(x => x || []), safe(listDocs('', 'dd_cases', ['title', 'number', 'status', 'closed'])).then(x => x || []),
    ]);
    return json({
      user: { id, name: user.name, avatar: user.avatar, member: user.member, admin: adminIds().includes(id) },
      tiers: BTIER,
      games: {
        murder: murder(mm, mmMeta),
        neighbor: neighbor(nqn, nqnB, nqnStats),
        custody: custody(coc),
        family: family(fb),
        deaddrop: deaddrop(dd, ddBadges, ddCases.map(d => ({ id: d.id, data: { title: d.data.title, number: d.data.number, status: d.data.status, closed: !!d.data.closed } }))),
      },
    });
  } catch (e) {
    console.error(e);
    return json({ error: 'Your profile is unavailable right now. Try again in a minute.' }, 503);
  }
};

export const config = { path: '/api/profile' };
