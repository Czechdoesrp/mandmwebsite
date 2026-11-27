// POST /api/admin — weekly challenge controls. Only Discord accounts listed in ADMIN_IDS can use it.
import crypto from 'node:crypto';
import { json, readSession, adminIds, siteUrl, env } from '../lib/neighbor/util.mjs';
import { getDoc, setDoc, deleteDoc, listDocs } from '../lib/neighbor/firestore.mjs';
import { postWebhook, COLORS } from '../lib/neighbor/discord.mjs';
import { registerCommands } from '../lib/register.mjs';
import { MUTATOR_NAMES, mutatorLines, currentChallenge, topWeek, topAllTime, ENDINGS } from '../lib/neighbor/game.mjs';
import { finalizeChallenge } from '../lib/neighbor/badges.mjs';

const medal = ['🥇', '🥈', '🥉'];

// Clearing a player's best score keeps their name, avatar and lives played (Ten Lives badge counts those).
// With no bestScore field, Firestore leaves them off the all-time board until they finish another life.
const clearBest = p => setDoc(`players/${p.uid}`, { uid: p.uid, name: p.name, avatar: p.avatar, lives: p.lives || 0, resetAt: new Date().toISOString() });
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
        const mutators = (b.mutators || []).filter(m => MUTATOR_NAMES[m]).slice(0, 4);
        const seed = Number.isInteger(b.seed) && b.seed > 0 ? b.seed : crypto.randomInt(1, 2 ** 31);
        const title = String(b.title || mutators.map(m => MUTATOR_NAMES[m]).join(' + ') || 'Same Life').slice(0, 60);
        const blurb = String(b.blurb || '').slice(0, 300);
        const prev = await currentChallenge();
        if (prev) await finalizeChallenge({ ...prev, active: false, endedAt: new Date().toISOString() }); // awards the weekly badges
        const id = `wk${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${crypto.randomBytes(2).toString('hex')}`;
        const c = { id, title, blurb, seed, mutators, attempts: b.attempts === 'one' ? 'one' : 'unlimited', active: true, startedAt: new Date().toISOString(), by: user.id };
        await setDoc(`challenges/${id}`, c);
        await setDoc('meta/current', { challengeId: id });
        if (b.announce) {
          await postWebhook({
            content: b.ping ? '@here' : undefined,
            allowed_mentions: { parse: b.ping ? ['everyone'] : [] },
            embeds: [{
              title: `🏡 This week: ${title}`, url: siteUrl() + '/', color: COLORS.night,
              description: [blurb, blurb ? '' : null, mutatorLines(mutators),
                '', `Everyone plays the same life (seed #${seed}).${c.attempts === 'one' ? ' **One attempt only.**' : ' Play as often as you like; your best counts.'}`,
                `[Play this week’s life](${siteUrl()}/?week=1)`].filter(x => x !== null).join('\n'),
              footer: { text: 'Log in with Discord in the game to make the leaderboard · /neighbor top board:This week' },
            }],
          }, null, env('DISCORD_WEEKLY_WEBHOOK_URL', '') || undefined);
        }
        return json({ ok: true, challenge: c });
      }
      case 'end': {
        const c = await currentChallenge();
        if (c) await finalizeChallenge({ ...c, active: false, endedAt: new Date().toISOString() }); // awards the weekly badges
        await setDoc('meta/current', { challengeId: null });
        return json({ ok: true });
      }
      case 'results': {
        const c = await currentChallenge();
        if (!c) return json({ error: 'No challenge is running.' }, 400);
        const top = await topWeek(c.id, 3);
        const lines = top.length
          ? top.map((r, i) => `${medal[i]} **${r.name}** · ${r.score.toLocaleString('en-US')} · ${ENDINGS[r.ending] || r.ending} in ${r.year}, count ${r.count}`)
          : ['Nobody finished a life this week.'];
        await postWebhook({ embeds: [{ title: `🏆 Weekly results: ${c.title}`, color: COLORS.mustard, description: lines.join('\n'), thumbnail: top[0] ? { url: top[0].avatar } : undefined, footer: { text: 'Nice Quiet Neighbor weekly challenge' } }] },
          null, env('DISCORD_WEEKLY_WEBHOOK_URL', '') || undefined);
        return json({ ok: true, posted: top.length });
      }
      case 'register': return json({ ok: true, registered: await registerCommands() });
      case 'test': {
        await postWebhook({ content: '✅ Nice Quiet Neighbor is connected. Newspaper clippings will appear in this channel.' });
        return json({ ok: true });
      }
      case 'status': {
        const c = await currentChallenge();
        const [top, all] = await Promise.all([c ? topWeek(c.id, 10) : [], topAllTime(10)]);
        return json({ ok: true, challenge: c, top, all, meta: await getDoc('meta/current') });
      }
      // ---- resetting high scores ----
      case 'resetAll': { // wipe the all-time board
        if (b.confirm !== 'RESET') return json({ error: 'Type RESET to confirm.' }, 400);
        const players = (await listDocs('', 'players')).map(d => ({ uid: d.id, ...d.data })).filter(p => p.bestScore !== undefined && p.bestScore !== null);
        await inChunks(players, clearBest);
        return json({ ok: true, cleared: players.length });
      }
      case 'resetPlayer': { // take one player off the all-time board
        const p = b.uid && await getDoc(`players/${b.uid}`);
        if (!p) return json({ error: 'Player not found.' }, 404);
        await clearBest({ ...p, uid: b.uid });
        return json({ ok: true, cleared: 1, name: p.name });
      }
      case 'resetWeek': { // wipe this week's board
        const c = await currentChallenge();
        if (!c) return json({ error: 'No challenge is running.' }, 400);
        const entries = await listDocs(`challenges/${c.id}`, 'entries');
        await inChunks(entries, e => deleteDoc(`challenges/${c.id}/entries/${e.id}`));
        return json({ ok: true, cleared: entries.length });
      }
      case 'removeEntry': { // take one player off this week's board (they can play again, even on one-attempt weeks)
        const c = await currentChallenge();
        if (!c || !b.uid) return json({ error: 'No challenge is running.' }, 400);
        await deleteDoc(`challenges/${c.id}/entries/${b.uid}`);
        return json({ ok: true, cleared: 1 });
      }
      default: return json({ error: 'Unknown action.' }, 400);
    }
  } catch (e) {
    console.error(e);
    return json({ error: e.message }, 500);
  }
};

export const config = { path: '/neighbor/api/admin' };
