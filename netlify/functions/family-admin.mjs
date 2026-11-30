// POST /family/api/admin — weekly challenge controls for Family Business. Only Discord accounts in ADMIN_IDS.
import crypto from 'node:crypto';
import { json, readSession, adminIds, siteUrl, env } from '../lib/family/util.mjs';
import { getDoc, setDoc, deleteDoc, listDocs } from '../lib/family/firestore.mjs';
import { postWebhook, COLORS } from '../lib/family/discord.mjs';
import { registerCommands } from '../lib/register.mjs';
import { MUTATOR_NAMES, GROUPS, mutatorLines, currentChallenge, closeChallenge, topWeek, topAllTime, ENDINGS, CITIES, BACKGROUNDS } from '../lib/family/game.mjs';

const medal = ['🥇', '🥈', '🥉'];
const weeklyHook = () => env('DISCORD_WEEKLY_WEBHOOK_URL', '') || undefined;
// Clearing a best score keeps name, avatar and families played; with no bestScore they drop off the board.
const clearBest = p => setDoc(`fb_players/${p.uid}`, { uid: p.uid, name: p.name, avatar: p.avatar, runs: p.runs || 0, resetAt: new Date().toISOString() });
async function inChunks(items, fn, size = 20) { for (let i = 0; i < items.length; i += size) await Promise.all(items.slice(i, i + size).map(fn)); }

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user || !adminIds().includes(user.id)) return json({ error: 'Admins only.' }, 403);
  let b;
  try { b = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }

  try {
    switch (b.action) {
      case 'publish': {
        const seen = new Set();
        const mutators = (b.mutators || []).filter(m => MUTATOR_NAMES[m]).filter(m => !GROUPS[m] || (!seen.has(GROUPS[m]) && seen.add(GROUPS[m]))).slice(0, 4);
        const seed = Number.isInteger(b.seed) && b.seed > 0 ? b.seed : crypto.randomInt(1, 2 ** 31);
        const city = CITIES[b.city] ? b.city : '', bg = BACKGROUNDS[b.bg] ? b.bg : '';
        const title = String(b.title || mutators.map(m => MUTATOR_NAMES[m]).join(' + ') || 'Same Dice').slice(0, 60);
        const blurb = String(b.blurb || '').slice(0, 300);
        const prev = await currentChallenge();
        if (prev) await closeChallenge({ ...prev, endedAt: new Date().toISOString() });
        const id = `wk${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${crypto.randomBytes(2).toString('hex')}`;
        const c = { id, title, blurb, seed, mutators, city, bg, attempts: b.attempts === 'one' ? 'one' : 'unlimited', active: true, startedAt: new Date().toISOString(), by: user.id };
        await setDoc(`fb_challenges/${id}`, c);
        await setDoc('fb_meta/current', { challengeId: id });
        if (b.announce) {
          await postWebhook({
            content: b.ping ? '@here' : undefined,
            allowed_mentions: { parse: b.ping ? ['everyone'] : [] },
            embeds: [{
              title: `🎩 This week: ${title}`, url: siteUrl() + '/?week=1', color: COLORS.gold,
              description: [blurb || null, `${city ? `City: **${CITIES[city]}**` : 'Any city'} · ${bg ? `Background: **${BACKGROUNDS[bg]}**` : 'any background'}`,
                mutatorLines(mutators), `Everyone gets the same dice (seed #${seed}).${c.attempts === 'one' ? ' **One attempt only.**' : ' Play as often as you like; your best family counts.'}`,
                `[Play this week’s challenge](${siteUrl()}/?week=1)`].filter(Boolean).join('\n\n'),
              footer: { text: 'Log in with Discord in the game to make the leaderboard · /family top board:This week' },
            }],
          }, null, weeklyHook());
        }
        return json({ ok: true, challenge: c });
      }
      case 'end': {
        const c = await currentChallenge();
        if (c) await closeChallenge({ ...c, endedAt: new Date().toISOString() });
        await setDoc('fb_meta/current', { challengeId: null });
        return json({ ok: true });
      }
      case 'results': {
        const c = await currentChallenge();
        if (!c) return json({ error: 'No challenge is running.' }, 400);
        const top = await topWeek(c.id, 3);
        const lines = top.length
          ? top.map((r, i) => `${medal[i]} **${r.name}** · ${r.score.toLocaleString('en-US')} · ${r.fam} · ${ENDINGS[r.ending] || r.ending} in ${r.year}`)
          : ['Nobody finished a family this week.'];
        await postWebhook({ embeds: [{ title: `🏆 Weekly results: ${c.title}`, color: COLORS.gold, description: lines.join('\n'), thumbnail: top[0] ? { url: top[0].avatar } : undefined, footer: { text: 'Family Business weekly challenge' } }] }, null, weeklyHook());
        return json({ ok: true, posted: top.length });
      }
      case 'register': return json({ ok: true, registered: await registerCommands() });
      case 'test': {
        await postWebhook({ content: '✅ Family Business is connected. Newspaper clippings will appear in this channel.' });
        return json({ ok: true });
      }
      case 'status': {
        const c = await currentChallenge();
        const [top, all] = await Promise.all([c ? topWeek(c.id, 10) : [], topAllTime(10)]);
        return json({ ok: true, challenge: c, top, all: all.filter(p => p.bestScore != null && p.bestScore >= 0) });
      }
      case 'resetAll': {
        if (b.confirm !== 'RESET') return json({ error: 'Type RESET to confirm.' }, 400);
        const players = (await listDocs('', 'fb_players')).map(d => ({ uid: d.id, ...d.data })).filter(p => p.bestScore != null);
        await inChunks(players, clearBest);
        return json({ ok: true, cleared: players.length });
      }
      case 'resetPlayer': {
        const p = b.uid && await getDoc(`fb_players/${b.uid}`);
        if (!p) return json({ error: 'Player not found.' }, 404);
        await clearBest({ ...p, uid: b.uid });
        return json({ ok: true, cleared: 1, name: p.name });
      }
      case 'resetWeek': {
        const c = await currentChallenge();
        if (!c) return json({ error: 'No challenge is running.' }, 400);
        const entries = await listDocs(`fb_challenges/${c.id}`, 'entries');
        await inChunks(entries, e => deleteDoc(`fb_challenges/${c.id}/entries/${e.id}`));
        return json({ ok: true, cleared: entries.length });
      }
      case 'removeEntry': {
        const c = await currentChallenge();
        if (!c || !b.uid) return json({ error: 'No challenge is running.' }, 400);
        await deleteDoc(`fb_challenges/${c.id}/entries/${b.uid}`);
        return json({ ok: true, cleared: 1 });
      }
      default: return json({ error: 'Unknown action.' }, 400);
    }
  } catch (e) {
    console.error(e);
    return json({ error: e.message }, 500);
  }
};

export const config = { path: '/family/api/admin' };
