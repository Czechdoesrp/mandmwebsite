// Handles this game's slash commands. Discord sends every command to /api/interactions
// (netlify/functions/interactions.mjs), which passes them here.
// Discord slash commands: /case play | top | me | week
// Discord sends each command here (set this URL as the app's "Interactions Endpoint URL"). No always-on bot needed.
import { json } from './util.mjs';
import { verifyInteraction, playUrl, COLORS } from './discord.mjs';
import { getDoc } from './firestore.mjs';
import { currentChallenges, topCareers, topCases, topWeek, mutatorLines, challengeLine, fmt } from './game.mjs';
import { badgeReport, badgeLines } from './badges.mjs';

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

  if (i.type === 2 && i.data?.name === 'case') {
    const sub = i.data.options?.[0];
    const user = i.member?.user || i.user || {};
    try {
      const cs = await currentChallenges(), running = ['case', 'career'].filter(t => cs[t]);
      const wkName = t => t === 'career' ? 'Career of the week' : 'Case of the week';
      if (sub?.name === 'play') {
        return reply({ title: '🔎 Murder & Motive', url: playUrl(), color: COLORS.blood,
          description: `Catch a killer in one case, or live a whole career on the force from your gold shield to retirement.\n\n**[Play now](${playUrl()})**\n\nTo get on the leaderboard and have your front page posted here, tap **Log in with Discord** on the game's title screen. (You don’t need the “Add App” button.)` +
            (running.length ? '\n\n' + running.map(t => `${wkName(t)}: **${cs[t].title}**`).join('\n') + `\n[Play this week’s challenges](${weekUrl()})` : '') });
      }
      if (sub?.name === 'top') {
        let board = sub.options?.find(o => o.name === 'board')?.value || 'careers';
        if (board === 'week') board = cs.case ? 'week_case' : 'week_career';
        if (board.startsWith('week_')) {
          const t = board.slice(5), c = cs[t];
          if (!c) return reply({ title: `No ${wkName(t).toLowerCase()} right now`, color: COLORS.ink, description: 'Check back when the next one is announced.' });
          const top = await topWeek(c.id, 10);
          return reply({ title: `🗓️ ${wkName(t)}: ${c.title}`, color: COLORS.blood, url: weekUrl(), description: top.length ? top.map(row).join('\n') : 'No entries yet. Be the first.' });
        }
        const t = board === 'cases' ? await topCases(10) : await topCareers(10);
        return reply({ title: board === 'cases' ? '🏆 Top 10 single cases' : '🏆 Top 10 careers', color: COLORS.gold, url: playUrl(), description: t.length ? t.map(row).join('\n') : 'No scores yet. Be the first.' });
      }
      if (sub?.name === 'me') {
        const p = user.id ? await getDoc(`mm_players/${user.id}`) : null;
        if (!p) return reply({ title: 'Nothing on record yet', color: COLORS.ink, description: `Play while logged in with Discord and your best results will show up here.\n**[Play now](${playUrl()})**` }, true);
        const weeks = await Promise.all(running.map(async t => { const w = await getDoc(`mm_challenges/${cs[t].id}/entries/${user.id}`); return `${wkName(t)} (${cs[t].title}): ${w ? `**${fmt(w.score)}**` : 'not played yet'}`; }));
        return reply({
          author: { name: p.name, icon_url: p.avatar }, color: COLORS.gold, title: 'Service record',
          description: [
            p.bestCareerRow ? `**Best career:** ${fmt(p.bestCareer)} · ${p.bestCareerRow.detail}` : '**Best career:** none yet',
            p.bestCaseRow ? `**Best case:** ${fmt(p.bestCase)} · ${p.bestCaseRow.detail}` : '**Best case:** none yet',
            `Careers played: ${p.careers || 0} · Cases played: ${p.cases || 0}`, ...weeks,
          ].join('\n'),
        });
      }
      if (sub?.name === 'badges') {
        const uid = sub.options?.find(o => o.name === 'user')?.value || user.id;
        const target = i.data.resolved?.users?.[uid] || (uid === user.id ? user : null);
        const rep = await badgeReport(uid);
        const name = rep.name || target?.global_name || target?.username || 'This detective';
        if (!Object.keys(rep.badges).length) return reply({ title: `${name} has no badges yet`, color: COLORS.ink, description: `Badges are earned by playing while logged in with Discord.\n**[Play now](${playUrl()})**` }, uid === user.id);
        return reply({ title: `🏅 ${name}'s badges`, color: COLORS.gold, url: playUrl(), description: badgeLines(rep) });
      }
      if (sub?.name === 'week') {
        if (!running.length) return reply({ title: 'No weekly challenge right now', color: COLORS.ink, description: 'Check back when the next one is announced.' });
        return reply({ title: '🗓️ This week', color: COLORS.blood, url: weekUrl(),
          description: running.map(t => { const c = cs[t]; return [`**${wkName(t)}: ${c.title}**`, c.blurb, mutatorLines(c.mutators), challengeLine(c) + (c.attempts === 'one' ? ' **One attempt only.**' : '')].filter(Boolean).join('\n'); }).join('\n\n') + `\n\n[Play this week’s challenges](${weekUrl()})` });
      }
    } catch (e) {
      console.error(e);
      return reply({ title: 'The leaderboard is unavailable right now', color: COLORS.blood, description: 'Try again in a minute.' }, true);
    }
  }
  return json({ type: 4, data: { content: 'Unknown command.', flags: 64 } });
};

