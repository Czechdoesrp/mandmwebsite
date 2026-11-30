// POST /custody/api/score — check a finished case, save it to the leaderboards, update the career, and post the front page to Discord.
import { json, readSession, siteUrl } from '../lib/custody/util.mjs';
import { getDoc } from '../lib/custody/firestore.mjs';
import { postWebhook, COLORS } from '../lib/custody/discord.mjs';
import { checkEntry, currentWeek, sameWeek, recordResult, outcome, mutNames, rankName, fmt, RANKS } from '../lib/custody/game.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user) return json({ error: 'Log in with Discord to post your result.' }, 401);
  if (!user.member && !user.admin) return json({ error: 'Join the Discord server to compete.' }, 403);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
  const e = body.entry || {};
  try {
    const player = await getDoc(`coc_players/${user.id}`);
    const r = checkEntry(e, player);
    if (r.error) return json({ error: r.error }, 400);
    const C = r.C;

    let challenge = null, weekNote = '';
    if (e.week) {
      const cur = await currentWeek();
      if (sameWeek(cur, e)) challenge = cur;
      else weekNote = 'That Case of the Week has ended, so this run counts for the all-time board only.';
    }

    const res = await recordResult(user, e, C, r.win, challenge);
    if (res.duplicate) return json({ ok: true, duplicate: true });

    // Front page → Discord. During a weekly case the post never names the killer.
    let posted = false, postError = null;
    try {
      const out = outcome(e, C), good = r.win;
      const lines = [`**${fmt(e.total)}** / 100 · ${C.sc.label} · ${out}`];
      if (!challenge) lines.unshift(`*${e.deck}*`);
      const extras = [e.parts.st ? 'read the staging' : null, e.deds ? `${e.deds} connection${e.deds > 1 ? 's' : ''}` : null, e.confessed ? 'got a confession' : null, e.parts.strk ? `${-e.parts.strk / 3} wrong pin${e.parts.strk < -3 ? 's' : ''}` : null].filter(Boolean);
      if (extras.length) lines.push(extras.join(' · '));
      if (challenge) lines.push(`🗓️ Case of the Week: **${challenge.title}**${res.weekly?.blocked ? ' (already played, not counted)' : res.weekly?.newBest ? ' · new personal best this week' : ''}`);
      if (res.newBest) lines.push('⭐ New personal best case');
      if (res.step) {
        const s = res.step;
        lines.push(`${RANKS[s.ra][0]} · rep ${fmt(s.car.rep)} (${s.d >= 0 ? '+' : ''}${s.d})${s.ra > s.rb ? ' · **promoted**' : s.ra < s.rb ? ' · busted down' : ''}`);
        if (s.nemNote === 'caught') lines.push(`🎯 Caught **${player?.career?.nem?.nick || 'their nemesis'}**, the killer who got away.`);
        if (s.nemNote === 'new') lines.push(`🕯️ **${s.car.nem.nick}** got away. They’ll be back.`);
      }
      await postWebhook({
        embeds: [{
          author: { name: user.name, icon_url: user.avatar },
          title: (challenge ? `Case of the Week: ${out}` : e.headline).slice(0, 250), description: lines.join('\n'),
          color: good ? COLORS.green : COLORS.red, url: siteUrl() + '/',
          footer: { text: 'Chain of Custody · /custody play' },
        }],
      });
      posted = true;
    } catch (err) { console.error(err); postError = 'Saved, but the Discord post failed.'; }

    return json({ ok: true, posted, postError, newBest: res.newBest, weekly: res.weekly, weekNote, career: res.career });
  } catch (err) {
    console.error(err);
    return json({ error: 'The leaderboard is unavailable right now. Your result wasn’t saved.' }, 503);
  }
};

export const config = { path: '/custody/api/score' };
