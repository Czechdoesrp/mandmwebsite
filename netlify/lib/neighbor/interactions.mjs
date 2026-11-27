// Handles this game's slash commands. Discord sends every command to /api/interactions
// (netlify/functions/interactions.mjs), which passes them here.
// Discord slash commands: /neighbor play | top | me | week | badges
// Discord sends each command here (set this URL as the app's "Interactions Endpoint URL"). No always-on bot needed.
import { json } from './util.mjs';
import { verifyInteraction, playUrl, COLORS } from './discord.mjs';
import { getDoc } from './firestore.mjs';
import { currentChallenge, topAllTime, topWeek, mutatorLines, ENDINGS } from './game.mjs';
import { BADGES, getStats } from './badges.mjs';

const reply = (embed, ephemeral = false) => json({ type: 4, data: { embeds: [embed], flags: ephemeral ? 64 : 0, allowed_mentions: { parse: [] } } });
const fmt = n => Number(n || 0).toLocaleString('en-US');
const medal = i => ['🥇', '🥈', '🥉'][i] || `**${i + 1}.**`;
const row = (r, i) => `${medal(i)} ${r.name} · **${fmt(r.score ?? r.bestScore)}** · ${ENDINGS[(r.best || r).ending] || ''} ${(r.best || r).year || ''}`.trim();

export default async (req) => {
  const raw = await req.text();
  if (!verifyInteraction(raw, req.headers.get('x-signature-ed25519'), req.headers.get('x-signature-timestamp'))) {
    return new Response('invalid request signature', { status: 401 });
  }
  const i = JSON.parse(raw);
  if (i.type === 1) return json({ type: 1 }); // Discord's PING check

  if (i.type === 2 && i.data?.name === 'neighbor') {
    const sub = i.data.options?.[0];
    const user = i.member?.user || i.user || {};
    try {
      if (sub?.name === 'play') {
        const c = await currentChallenge();
        return reply({ title: '🏡 Nice Quiet Neighbor', url: playUrl(), color: COLORS.teal,
          description: `Live one quiet life, from 18 until it ends. Keep the other life offscreen.\n\n**[Play now](${playUrl()})**\n\nTo get on the leaderboard and have your clipping posted here, tap **Log in with Discord** at the top of the game page. (You don’t need the “Add App” button.)` +
            (c ? `\n\nThis week: **${c.title}**. [Play the weekly challenge](${playUrl()}?week=1)` : '') });
      }
      if (sub?.name === 'top') {
        const board = sub.options?.find(o => o.name === 'board')?.value || 'all';
        if (board === 'week') {
          const c = await currentChallenge();
          if (!c) return reply({ title: 'No weekly challenge right now', color: COLORS.night, description: 'Check back when the next one is announced.' });
          const t = await topWeek(c.id, 10);
          return reply({ title: `🗓️ This week: ${c.title}`, color: COLORS.night, url: playUrl() + '?week=1', description: t.length ? t.map(row).join('\n') : 'No entries yet. Be the first.' });
        }
        const t = await topAllTime(10);
        return reply({ title: '🏆 Nice Quiet Neighbor: all-time top 10', color: COLORS.mustard, url: playUrl(), description: t.length ? t.map(row).join('\n') : 'No scores yet. Be the first.' });
      }
      if (sub?.name === 'me') {
        const p = user.id ? await getDoc(`players/${user.id}`) : null;
        if (!p) return reply({ title: 'No lives on record yet', color: COLORS.teal, description: `Play while logged in with Discord and your best life will show up here.\n**[Play now](${playUrl()})**` }, true);
        const c = await currentChallenge();
        const w = c ? await getDoc(`challenges/${c.id}/entries/${user.id}`) : null;
        if (p.bestScore === undefined || p.bestScore === null) return reply({ author: { name: p.name, icon_url: p.avatar }, color: COLORS.teal, title: 'No best life yet', description: `The scores were reset. Finish a life while logged in to get back on the board.\nLives played: ${p.lives || 0}\n**[Play now](${playUrl()})**` }, true);
        const b = p.best || {};
        return reply({
          author: { name: p.name, icon_url: p.avatar }, color: COLORS.teal, title: 'Best life',
          description: [`**${fmt(p.bestScore)}** points`, b.headline ? `“${b.headline}”` : null,
            `${ENDINGS[b.ending] || ''} in ${b.year} at age ${b.age} · count ${b.count}`, `Lives played: ${p.lives}`,
            c ? (w ? `This week (${c.title}): **${fmt(w.score)}**` : `This week (${c.title}): not played yet`) : null].filter(Boolean).join('\n'),
        });
      }
      if (sub?.name === 'badges') {
        const pick = sub.options?.find(o => o.name === 'player')?.value;
        const uid = pick || user.id;
        const who = pick ? i.data.resolved?.users?.[pick] : user;
        const [doc, stats] = await Promise.all([getDoc(`badges/${uid}`), getStats()]);
        const have = (doc && doc.have) || {}, total = Object.keys(BADGES).length, n = Object.keys(have).length;
        const name = (doc && doc.name) || who?.global_name || who?.username || 'That player';
        if (!n) return reply({ title: `${name} has no badges yet`, color: COLORS.teal, description: `Badges are earned in the game while logged in with Discord.\n**[Play now](${playUrl()})**` }, !pick);
        const pct = id => stats.players ? Math.max(1, Math.round(100 * ((stats.counts || {})[id] || 0) / stats.players)) : null;
        const list = t => Object.keys(have).filter(id => BADGES[id] && BADGES[id][1] === t);
        const show = (t, icon) => { const l = list(t); return l.length ? `${icon} ${l.map(id => `**${BADGES[id][0]}**${pct(id) ? ` (${pct(id)}%)` : ''}`).join(' · ')}` : null; };
        const cu = list('u').length, cc = list('c').length;
        return reply({
          author: doc && doc.avatar ? { name, icon_url: doc.avatar } : { name }, color: list('l').length ? COLORS.brick : COLORS.mustard,
          title: `${n} of ${total} badges`, url: playUrl(),
          description: [show('l', '🏆 Legendary:'), show('r', '🎖️ Rare:'), cu || cc ? `Plus ${cu} uncommon and ${cc} common.` : null].filter(Boolean).join('\n\n'),
          footer: { text: 'Percentages show how many players have each badge' },
        });
      }
      if (sub?.name === 'week') {
        const c = await currentChallenge();
        if (!c) return reply({ title: 'No weekly challenge right now', color: COLORS.night, description: 'Check back when the next one is announced.' });
        return reply({ title: `🗓️ This week: ${c.title}`, color: COLORS.night, url: playUrl() + '?week=1',
          description: [c.blurb, mutatorLines(c.mutators), `Seed #${c.seed}${c.attempts === 'one' ? ' · one attempt only' : ''}`, `[Play this week’s life](${playUrl()}?week=1)`].filter(Boolean).join('\n\n') });
      }
    } catch (e) {
      console.error(e);
      return reply({ title: 'The leaderboard is unavailable right now', color: COLORS.brick, description: 'Try again in a minute.' }, true);
    }
  }
  return json({ type: 4, data: { content: 'Unknown command.', flags: 64 } });
};

