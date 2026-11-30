// Family Business slash commands: /family play | top | me | week.
// Discord sends every command to /api/interactions (netlify/functions/interactions.mjs), which passes /family here.
import { json } from './util.mjs';
import { verifyInteraction, playUrl, COLORS } from './discord.mjs';
import { getDoc } from './firestore.mjs';
import { currentChallenge, topAllTime, topWeek, mutatorLines, ENDINGS, CITIES, BACKGROUNDS } from './game.mjs';

const reply = (embed, ephemeral = false) => json({ type: 4, data: { embeds: [embed], flags: ephemeral ? 64 : 0, allowed_mentions: { parse: [] } } });
const fmt = n => Number(n || 0).toLocaleString('en-US');
const medal = i => ['🥇', '🥈', '🥉'][i] || `**${i + 1}.**`;
const row = (r, i) => { const b = r.best || r; return `${medal(i)} ${r.name} · **${fmt(r.score ?? r.bestScore)}** · ${b.fam || ''} (${b.city || ''}${b.cities > 1 ? ` +${b.cities - 1}` : ''}) · ${ENDINGS[b.ending] || ''} ${b.year || ''}`.trim(); };
const rules = c => [c.city ? `City: **${CITIES[c.city]}**` : 'Any city', c.bg ? `Background: **${BACKGROUNDS[c.bg]}**` : 'any background'].join(' · ');

export default async (req) => {
  const raw = await req.text();
  if (!verifyInteraction(raw, req.headers.get('x-signature-ed25519'), req.headers.get('x-signature-timestamp'))) {
    return new Response('invalid request signature', { status: 401 });
  }
  const i = JSON.parse(raw);
  if (i.type === 1) return json({ type: 1 });
  if (i.type === 2 && i.data?.name === 'family') {
    const sub = i.data.options?.[0];
    const user = i.member?.user || i.user || {};
    try {
      if (sub?.name === 'play') {
        const c = await currentChallenge();
        return reply({ title: '🎩 Family Business', url: playUrl(), color: COLORS.felt,
          description: `Take over one corner of an American city in 1950. Build the rackets, pay off the cops, keep the feds bored, and hand the chair down for as long as the family lasts.\n\n**[Play now](${playUrl()})**\n\nLog in with Discord on the game page to get on the leaderboard and have your clipping posted here.` +
            (c ? `\n\nThis week: **${c.title}**. [Play the weekly challenge](${playUrl()}?week=1)` : '') });
      }
      if (sub?.name === 'top') {
        const board = sub.options?.find(o => o.name === 'board')?.value || 'all';
        if (board === 'week') {
          const c = await currentChallenge();
          if (!c) return reply({ title: 'No weekly challenge right now', color: COLORS.felt, description: 'Check back when the next one is announced.' });
          const t = await topWeek(c.id, 10);
          return reply({ title: `🗓️ This week: ${c.title}`, color: COLORS.felt, url: playUrl() + '?week=1', description: t.length ? t.map(row).join('\n') : 'No families yet. Be the first.' });
        }
        const t = await topAllTime(10);
        return reply({ title: '🏆 Family Business: all-time top 10', color: COLORS.gold, url: playUrl(), description: t.length ? t.map(row).join('\n') : 'No scores yet. Be the first.' });
      }
      if (sub?.name === 'me') {
        const p = user.id ? await getDoc(`fb_players/${user.id}`) : null;
        if (!p || p.bestScore === undefined || p.bestScore === null || p.bestScore < 0) return reply({ title: 'No family on record yet', color: COLORS.felt, description: `Finish a family while logged in with Discord and your best will show up here.${p ? `\nFamilies played: ${p.runs || 0}` : ''}\n**[Play now](${playUrl()})**` }, true);
        const c = await currentChallenge();
        const w = c ? await getDoc(`fb_challenges/${c.id}/entries/${user.id}`) : null;
        const b = p.best || {};
        return reply({
          author: { name: p.name, icon_url: p.avatar }, color: COLORS.felt, title: 'Best family',
          description: [`**${fmt(p.bestScore)}** points`, b.headline ? `“${b.headline}”` : null,
            `${b.fam} · ${b.city}${b.cities > 1 ? ` and ${b.cities - 1} more` : ''} · ${b.bosses} boss${b.bosses > 1 ? 'es' : ''} · ${ENDINGS[b.ending] || ''} in ${b.year}`,
            `Families played: ${p.runs}`, c ? (w ? `This week (${c.title}): **${fmt(w.score)}**` : `This week (${c.title}): not played yet`) : null].filter(Boolean).join('\n'),
        });
      }
      if (sub?.name === 'week') {
        const c = await currentChallenge();
        if (!c) return reply({ title: 'No weekly challenge right now', color: COLORS.felt, description: 'Check back when the next one is announced.' });
        return reply({ title: `🗓️ This week: ${c.title}`, color: COLORS.felt, url: playUrl() + '?week=1',
          description: [c.blurb, rules(c), mutatorLines(c.mutators), `Seed #${c.seed}${c.attempts === 'one' ? ' · one attempt only' : ''}`, `[Play this week’s challenge](${playUrl()}?week=1)`].filter(Boolean).join('\n\n') });
      }
    } catch (e) {
      console.error(e);
      return reply({ title: 'The leaderboard is unavailable right now', color: COLORS.cherry, description: 'Try again in a minute.' }, true);
    }
  }
  return json({ type: 4, data: { content: 'Unknown command.', flags: 64 } });
};
