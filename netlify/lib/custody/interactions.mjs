// Discord slash commands: /custody play | top | me | week
// The site's /api/interactions sends /custody here.
import { json } from './util.mjs';
import { verifyInteraction, playUrl, COLORS } from './discord.mjs';
import { getDoc } from './firestore.mjs';
import { currentWeek, topWeek, topCases, topCareers, mutatorLines, weekLine, rankName, fmt } from './game.mjs';

const reply = (embed, ephemeral = false) => json({ type: 4, data: { embeds: [embed], flags: ephemeral ? 64 : 0, allowed_mentions: { parse: [] } } });
const medal = i => ['🥇', '🥈', '🥉'][i] || `**${i + 1}.**`;
const row = (r, i) => `${medal(i)} ${r.name} · **${fmt(r.score)}** · ${r.detail || ''}`.trim();
const weekUrl = () => playUrl() + '?week=1';

export default async (req) => {
  const raw = await req.text();
  if (!verifyInteraction(raw, req.headers.get('x-signature-ed25519'), req.headers.get('x-signature-timestamp'))) {
    return new Response('invalid request signature', { status: 401 });
  }
  const i = JSON.parse(raw);
  if (i.type === 1) return json({ type: 1 }); // Discord's PING check

  if (i.type === 2 && i.data?.name === 'custody') {
    const sub = i.data.options?.[0];
    const user = i.member?.user || i.user || {};
    try {
      const w = await currentWeek();
      if (sub?.name === 'play') {
        return reply({ title: '🔎 Chain of Custody', url: playUrl(), color: COLORS.ink,
          description: `Work a crime scene, send evidence to the lab, break the suspects and win at trial. Every case is different.\n\n**[Play now](${playUrl()})**\n\nLog in with Discord on the game page to get on the leaderboards and have your front page posted here.` +
            (w ? `\n\nCase of the Week: **${w.title}** · [work it](${weekUrl()})` : '') });
      }
      if (sub?.name === 'top') {
        const board = sub.options?.find(o => o.name === 'board')?.value || (w ? 'week' : 'cases');
        if (board === 'week') {
          if (!w) return reply({ title: 'No Case of the Week right now', color: COLORS.ink, description: 'Check back when the next one is announced.' });
          const top = await topWeek(w.id, 10);
          return reply({ title: `🗓️ Case of the Week: ${w.title}`, color: COLORS.tent, url: weekUrl(), description: top.length ? top.map(row).join('\n') : 'No entries yet. Be the first.' });
        }
        const t = board === 'careers' ? await topCareers(10) : await topCases(10);
        return reply({ title: board === 'careers' ? '🏆 Top 10 careers (by rep)' : '🏆 Top 10 cases', color: COLORS.tent, url: playUrl(), description: t.length ? t.map(row).join('\n') : 'No scores yet. Be the first.' });
      }
      if (sub?.name === 'me') {
        const p = user.id ? await getDoc(`coc_players/${user.id}`) : null;
        if (!p) return reply({ title: 'Nothing on record yet', color: COLORS.ink, description: `Play while logged in with Discord and your record will show up here.\n**[Play now](${playUrl()})**` }, true);
        const mine = w ? await getDoc(`coc_challenges/${w.id}/entries/${user.id}`) : null;
        const c = p.career || {};
        return reply({
          author: { name: p.name, icon_url: p.avatar }, color: COLORS.tent, title: 'Service record',
          description: [
            `**${rankName(c.rep)}** · rep ${fmt(c.rep || 0)} · streak ${c.streak || 0}`,
            p.bestCaseRow ? `**Best case:** ${fmt(p.bestCase)} · ${p.bestCaseRow.detail}` : '**Best case:** none yet',
            `Cases worked: ${p.cases || 0} · convictions: ${c.wins || 0}`,
            c.nem ? `Still at large: **${c.nem.nick}**` : null,
            w ? `Case of the Week (${w.title}): ${mine ? `**${fmt(mine.score)}**` : 'not played yet'}` : null,
          ].filter(Boolean).join('\n'),
        });
      }
      if (sub?.name === 'week') {
        if (!w) return reply({ title: 'No Case of the Week right now', color: COLORS.ink, description: 'Check back when the next one is announced.' });
        return reply({ title: `🗓️ Case of the Week: ${w.title}`, color: COLORS.tent, url: weekUrl(),
          description: [w.blurb, mutatorLines(w.mutators), weekLine(w) + (w.attempts === 'one' ? ' **One attempt only.**' : ''), `[Work this week’s case](${weekUrl()})`].filter(Boolean).join('\n') });
      }
    } catch (e) {
      console.error(e);
      return reply({ title: 'The leaderboard is unavailable right now', color: COLORS.red, description: 'Try again in a minute.' }, true);
    }
  }
  return json({ type: 4, data: { content: 'Unknown command.', flags: 64 } });
};

