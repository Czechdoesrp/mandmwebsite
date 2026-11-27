// Badges: saved per Discord account, checked where the server can check them, counted for rarity,
// and announced in Discord when they're rare or legendary. Must match BADGES in public/index.html.
import { getDoc, setDoc, topDocs } from './firestore.mjs';
import { postWebhook, COLORS } from './discord.mjs';
import { siteUrl } from './util.mjs';

// id: [name, tier (c/u/r/l), how to earn it, needs a finished life, awarded only by the server]
export const BADGES = {
  firstday: ["First Day","c","Get your first job.",0,0],
  settled: ["Settled Down","c","Get married.",0,0],
  homeowner: ["Homeowner","c","Buy a house.",0,0],
  openbiz: ["Open for Business","c","Open a business.",0,0],
  fullhouse: ["Full House","u","Have three kids.",0,0],
  freeclear: ["Free and Clear","u","Pay off your mortgage.",0,0],
  corner: ["Corner Office","u","Reach the top of any job ladder.",0,0],
  goldwatch: ["Gold Watch","u","Retire from your job with a pension.",0,0],
  regular: ["Regular","u","Be a regular at three different hangouts over the decades.",0,0],
  pillar: ["Pillar of the Community","r","Reach maximum standing in town.",0,0],
  chain: ["Regional Chain","r","Grow a business into a regional chain.",0,0],
  millionaire: ["Millionaire","r","Reach a $1 million net worth in today’s dollars.",0,0],
  moon: ["Small Step","u","Watch the moon landing.",0,0],
  y2k: ["Party Like It’s 1999","u","Be at the New Year’s Eve 1999 party.",0,0],
  lockdown: ["Lockdown","u","Be inside during the 2020 lockdown.",0,0],
  veteran: ["Veteran","r","Come home from the war.",0,0],
  coldcase: ["Cold Case","c","Have a case go cold.",0,0],
  knock: ["Knock Knock","u","Survive a detective at your door and finish free.",1,0],
  aheadlab: ["Ahead of the Lab","u","Have new forensics reopen a case and still finish free.",1,0],
  dnaera: ["Into the DNA Era","u","Finish free after 2000 with 3 or more cases.",1,0],
  nqn: ["Nice Quiet Neighbor","u","Finish free with 2 or more cases and no detective ever at your door.",1,0],
  closecall: ["Close Call","r","A case reaches 95% and you still finish free.",1,0],
  longgame: ["The Long Game","r","Finish free at age 80 or older.",1,0],
  deal: ["The Deal","u","Take a plea deal.",0,0],
  moneywell: ["Money Well Spent","u","Beat a trial with the best lawyer money can buy.",0,0],
  walkedfree: ["Walked Free","r","Beat a trial with the public defender.",0,0],
  dayone: ["Day One","c","Go to prison.",0,0],
  minsec: ["Model Inmate","u","Reach minimum security.",0,0],
  trustee: ["Trustee","u","Become a trustee.",0,0],
  graduation: ["Graduation Day","u","Earn a bachelor’s degree inside.",0,0],
  face: ["Face to Face","u","Meet a victim’s family member and tell the truth.",0,0],
  burned: ["Should Have Burned It","u","Sell your memoir.",0,0],
  technicality: ["Technicality","r","Get a conviction overturned on appeal.",0,0],
  secondact: ["Second Act","r","Get paroled, then finish free.",1,0],
  notorious: ["Notorious","r","Have a book, a TV special, and a documentary made about you.",0,0],
  longway: ["The Long Way Out","r","Get out of prison with 3 or more convictions.",0,0],
  deathrow: ["Death Row","u","Be sentenced to death.",0,0],
  stay: ["Stay of Execution","u","Win a stay.",0,0],
  lastmeal: ["Last Meal","u","Reach your last meal.",0,0],
  commuted: ["Commuted","r","Get off death row by appeal, clemency, or a court ruling.",0,0],
  clemency: ["Clemency","r","Have the governor spare your life.",0,0],
  furman: ["Furman","r","Be spared by the 1972 Supreme Court ruling.",0,0],
  dbl: ["Double or Nothing","u","Win the bet: finish free with Double or Nothing on.",1,0],
  podium: ["Podium","u","Finish in the top 3 of a weekly challenge three times.",0,1],
  weeklywin: ["Weekly Winner","r","Finish first in a weekly challenge.",0,1],
  tenlives: ["Ten Lives","u","Finish 10 lives.",0,1],
  completionist: ["Completionist","r","Earn 30 badges.",0,1],
  untouchable: ["Untouchable","l","Finish free with 10 or more cases, after 2010.",1,0],
  houdini: ["Houdini","l","Be sentenced to death, and later finish the game free.",1,0],
  perfect: ["The Perfect Neighbor","l","Finish free at 80+ with maximum standing, a regional chain, a marriage that lasted, three kids, and no detective ever at your door.",1,0],
  dynasty: ["Dynasty","l","Win the weekly challenge three weeks in a row.",0,1],
  grandslam: ["Grand Slam","l","Earn every other badge in the game.",0,1],
};
export const TIER_NAMES = { c: 'Common', u: 'Uncommon', r: 'Rare', l: 'Legendary' };
const ALL = Object.keys(BADGES);

// Badges that need a finished life are checked against the life the server already saved.
const free = l => l && l.ending !== 'prison';
const LIFE_RULES = {
  knock: free, aheadlab: free, closecall: free, secondact: free, houdini: free,
  dnaera: l => free(l) && l.year >= 2000 && l.count >= 3,
  nqn: l => free(l) && l.count >= 2,
  longgame: l => free(l) && l.age >= 80,
  untouchable: l => free(l) && l.count >= 10 && l.year >= 2010,
  perfect: l => free(l) && l.age >= 80,
  dbl: (l, ch) => free(l) && !!ch && (ch.mutators || []).includes('double'),
};

async function post(user, ids, stats) {
  const big = ids.filter(id => ['r', 'l'].includes(BADGES[id][1]));
  if (!big.length) return;
  const lines = big.map(id => {
    const [name, tier, desc] = BADGES[id], n = (stats.counts || {})[id] || 1;
    const rarity = n <= 1 ? 'Nobody else in the server has this badge.' : `Only ${n} players have this badge.`;
    return tier === 'l' ? `🏆 **LEGENDARY: ${name}**\n${desc}\n*${rarity}*` : `🎖️ **${name}** · Rare\n${desc}\n*${rarity}*`;
  });
  const leg = big.some(id => BADGES[id][1] === 'l');
  try {
    await postWebhook({ embeds: [{
      author: { name: user.name, icon_url: user.avatar },
      title: leg ? `${user.name} earned a legendary badge` : `${user.name} earned a rare badge`,
      description: lines.join('\n\n'), color: leg ? COLORS.brick : COLORS.mustard, url: siteUrl() + '/',
      footer: { text: 'Nice Quiet Neighbor · /neighbor badges' },
    }] });
  } catch (e) { console.error('badge post failed', e); }
}

/**
 * Give badges to a player. from: 'client' (checked against rules) or 'server' (weekly results, lifetime counts).
 * Returns { added, server } where server lists badges the server added on its own (Completionist and friends).
 */
export async function award(user, ids, { lifeId = null, from = 'client' } = {}) {
  const doc = (await getDoc(`badges/${user.id}`)) || { uid: user.id, have: {}, n: 0, podiums: 0 };
  const have = doc.have || {};
  const isNewPlayer = !Object.keys(have).length;
  let life = null, ch = null;
  if (lifeId && /^[a-z0-9]{6,32}$/.test(lifeId)) {
    life = await getDoc(`lives/${user.id}_${lifeId}`);
    if (life && life.challengeId) ch = await getDoc(`challenges/${life.challengeId}`);
  }
  const now = new Date().toISOString(), added = [];
  for (const id of [...new Set(ids || [])]) {
    const d = BADGES[id];
    if (!d || have[id]) continue;
    if (from === 'client') {
      if (d[4]) continue;                                  // weekly and lifetime badges only come from the server
      if (d[3] && !(life && LIFE_RULES[id] && LIFE_RULES[id](life, ch))) continue;
    }
    have[id] = { at: now, life: lifeId || null }; added.push(id);
  }
  // lifetime badges
  const server = [];
  const give = id => { if (!have[id]) { have[id] = { at: now }; added.push(id); server.push(id); } };
  const p = await getDoc(`players/${user.id}`);
  if (p && p.lives >= 10) give('tenlives');
  if (Object.keys(have).length >= 30) give('completionist');
  if (ALL.filter(id => id !== 'grandslam').every(id => have[id])) give('grandslam');
  if (!added.length) return { added, server, have };

  await setDoc(`badges/${user.id}`, { ...doc, uid: user.id, name: user.name, avatar: user.avatar, have, n: Object.keys(have).length });
  const stats = (await getDoc('stats/badges')) || { players: 0, counts: {} };
  stats.counts = stats.counts || {};
  if (isNewPlayer) stats.players = (stats.players || 0) + 1;
  added.forEach(id => { stats.counts[id] = (stats.counts[id] || 0) + 1; });
  await setDoc('stats/badges', stats);
  await post(user, added, stats);
  return { added, server, have, stats };
}

export const getStats = async () => (await getDoc('stats/badges')) || { players: 0, counts: {} };

/** When a weekly challenge ends: Weekly Winner, Podium (three top-3 finishes), Dynasty (three wins in a row). */
export async function finalizeChallenge(c) {
  if (!c || c.finalized) return;
  const top = await topWeek3(c.id);
  const meta = (await getDoc('meta/winners')) || { list: [] };
  const list = [...(meta.list || []), top[0] ? top[0].uid : null].slice(-10);
  await setDoc('meta/winners', { list });
  for (let i = 0; i < top.length; i++) {
    const r = top[i], user = { id: r.uid, name: r.name, avatar: r.avatar };
    const doc = (await getDoc(`badges/${r.uid}`)) || { uid: r.uid, have: {}, n: 0, podiums: 0 };
    const podiums = (doc.podiums || 0) + 1;
    await setDoc(`badges/${r.uid}`, { ...doc, podiums });
    const ids = [];
    if (i === 0) ids.push('weeklywin');
    if (podiums >= 3) ids.push('podium');
    if (i === 0 && list.length >= 3 && list.slice(-3).every(u => u === r.uid)) ids.push('dynasty');
    if (ids.length) await award(user, ids, { from: 'server' });
  }
  await setDoc(`challenges/${c.id}`, { ...c, active: false, finalized: true, endedAt: c.endedAt || new Date().toISOString() });
}
const topWeek3 = id => topDocs(`challenges/${id}`, 'entries', 'score', 3);
