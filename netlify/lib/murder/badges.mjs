// Achievements: the server awards what it can check from verified results, accepts the story badges
// only the game can see, keeps the rarity counts, and posts Rare and Legendary unlocks to Discord.
import { getDoc, setDoc } from './firestore.mjs';
import { postWebhook, COLORS } from './discord.mjs';
import { env } from './util.mjs';
import { BADGES, BTIER, BCLAIM, isConv, caseBadges, careerBadges, collectorBadges } from './gen.mjs';
import { topWeek } from './game.mjs';

const BY = Object.fromEntries(BADGES.map(b => [b.id, b]));
const badgeHook = () => env('BADGE_WEBHOOK_URL', '') || undefined;
const TIER_ICON = { c: '▫️', u: '🔹', r: '💎', l: '🏆' };

/** Badges from a verified result, plus how many killers it convicted. */
export function badgesFromResult(kind, e, inWeek) {
  if (kind === 'case') {
    const ids = caseBadges(e, e.diff, e.muts || [], parseInt(e.code, 36));
    if (inWeek) ids.push('weekcase');
    return { ids, collars: isConv(e) ? 1 : 0 };
  }
  const ids = careerBadges(e);
  if (inWeek) ids.push('weekcase');
  return { ids, collars: (e.cases || []).filter(isConv).length };
}
export const claimable = ids => [...new Set((Array.isArray(ids) ? ids : []).filter(id => BCLAIM.includes(id)))];

/** Add badges to a player. Returns the ids that are new. Posts Rare and Legendary unlocks. */
export async function award(user, ids, extra = {}) {
  const p = (await getDoc(`mm_players/${user.id}`)) || { uid: user.id, name: user.name, avatar: user.avatar, cases: 0, careers: 0 };
  const have = { ...(p.badges || {}) }, now = new Date().toISOString();
  const collars = (p.collars || 0) + (extra.collars || 0);
  const podiums = (p.podiums || 0) + (extra.podiums || 0);
  const add = new Set(ids.filter(id => BY[id]));
  if (collars >= 10) add.add('tencollars');
  if (podiums >= 3) add.add('podium');
  const fresh = [];
  for (const id of add) if (!have[id]) { have[id] = now; fresh.push(id); }
  for (const id of collectorBadges(have)) if (!have[id]) { have[id] = now; fresh.push(id); }
  const update = { ...p, uid: user.id, name: user.name || p.name, avatar: user.avatar || p.avatar, badges: have, collars, podiums, ...(extra.streak ? { wstreak: extra.streak } : {}) };
  await setDoc(`mm_players/${user.id}`, update);
  if (!fresh.length) return [];

  const meta = (await getDoc('mm_meta/badges')) || { counts: {}, players: 0 };
  meta.counts = meta.counts || {};
  if (Object.keys(have).length === fresh.length) meta.players = (meta.players || 0) + 1;
  for (const id of fresh) meta.counts[id] = (meta.counts[id] || 0) + 1;
  await setDoc('mm_meta/badges', meta);

  for (const id of fresh) {
    const b = BY[id];
    if (b.tier !== 'r' && b.tier !== 'l') continue;
    const others = (meta.counts[id] || 1) - 1, pct = meta.players ? Math.max(1, Math.round(100 * meta.counts[id] / meta.players)) : 100;
    const text = b.tier === 'l'
      ? `🏆 **LEGENDARY:** ${user.name} has earned **${b.name}**. ${others ? `Only ${others} other detective${others === 1 ? ' has' : 's have'} it.` : 'Nobody else in the server has this badge.'}`
      : `💎 ${user.name} just earned **${b.name}**, one of the rarest badges in Murder & Motive.${meta.players >= 20 ? ` Only ${pct}% of players have it.` : ''}`;
    try {
      await postWebhook({ embeds: [{ author: { name: user.name, icon_url: user.avatar }, description: `${text}\n*${b.how}.*`, color: b.tier === 'l' ? COLORS.gold : COLORS.blood, footer: { text: `${BTIER[b.tier]} badge · /case badges` } }] }, null, badgeHook());
    } catch (err) { console.error('badge post failed', err.message); }
  }
  return fresh;
}

/** When a weekly challenge closes: Weekly Winner, Podium and Dynasty. Runs once per challenge. */
export async function awardWeek(c) {
  if (!c || c.awarded) return;
  const top = await topWeek(c.id, 3);
  for (let i = 0; i < top.length; i++) {
    const r = top[i]; if (!r.uid) continue;
    const p = (await getDoc(`mm_players/${r.uid}`)) || {};
    const ids = [];
    let streak;
    if (i === 0) {
      ids.push('weeklywinner');
      const s = (p.wstreak || {})[c.type] || {};
      const n = c.prevId && s.last === c.prevId ? (s.n || 1) + 1 : 1;
      streak = { ...(p.wstreak || {}), [c.type]: { last: c.id, n } };
      if (n >= 3) ids.push('dynasty');
    }
    await award({ id: r.uid, name: r.name, avatar: r.avatar }, ids, { podiums: 1, streak });
  }
  await setDoc(`mm_challenges/${c.id}`, { ...c, awarded: true });
}

/** A player's badges and how rare each badge is. */
export async function badgeReport(uid) {
  const [p, meta] = await Promise.all([uid ? getDoc(`mm_players/${uid}`) : null, getDoc('mm_meta/badges')]);
  return { badges: (p && p.badges) || {}, name: p ? p.name : null, counts: (meta && meta.counts) || {}, players: (meta && meta.players) || 0 };
}

/** Text for /case badges. */
export function badgeLines(rep) {
  const have = rep.badges, ids = Object.keys(have).filter(id => BY[id]);
  const pct = id => rep.players ? Math.max(1, Math.round(100 * (rep.counts[id] || 0) / rep.players)) : null;
  const out = [`**${ids.length} of ${BADGES.length} badges**`];
  for (const t of ['l', 'r', 'u', 'c']) {
    const got = ids.filter(id => BY[id].tier === t).sort((a, b) => (rep.counts[a] || 0) - (rep.counts[b] || 0));
    const total = BADGES.filter(b => b.tier === t).length;
    if (!got.length) { out.push(`${TIER_ICON[t]} ${BTIER[t]}: 0 of ${total}`); continue; }
    out.push(`${TIER_ICON[t]} **${BTIER[t]}** (${got.length} of ${total}): ` + got.map(id => `${BY[id].name}${pct(id) != null && t !== 'c' ? ` (${pct(id)}%)` : ''}`).join(', '));
  }
  return out.join('\n').slice(0, 3900);
}
