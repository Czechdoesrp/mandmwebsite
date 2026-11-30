// POST /custody/api/admin — Case of the Week controls. Only Discord accounts listed in ADMIN_IDS can use it.
import crypto from 'node:crypto';
import { json, readSession, adminIds, siteUrl, env } from '../lib/custody/util.mjs';
import { getDoc, setDoc, listDocs, deleteDoc } from '../lib/custody/firestore.mjs';
import { postWebhook, COLORS } from '../lib/custody/discord.mjs';
import { registerCommands } from '../lib/register.mjs';
import { MUTS, gen, genOpts, currentWeek, setCurrent, topWeek, topCases, topCareers, mutatorLines, mutNames, weekLine, fmt } from '../lib/custody/game.mjs';

const medal = ['🥇', '🥈', '🥉'];
const weeklyHook = () => env('DISCORD_WEEKLY_WEBHOOK_URL', '') || undefined;
const endWeek = async c => { if (c) await setDoc(`coc_challenges/${c.id}`, { ...c, active: false, endedAt: new Date().toISOString() }); };

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user || !adminIds().includes(user.id)) return json({ error: 'Admins only.' }, 403);
  let b;
  try { b = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }

  try {
    switch (b.action) {
      case 'publish': {
        const seed = Number(b.seed);
        if (!Number.isInteger(seed) || seed < 1 || seed > 4294967295) return json({ error: 'That isn’t a valid case number.' }, 400);
        const mutators = [...new Set((b.mutators || []).filter(m => MUTS[m]))].slice(0, 3);
        const c = {
          seed, mutators, attempts: b.attempts === 'one' ? 'one' : 'unlimited', active: true, startedAt: new Date().toISOString(), by: user.id,
          title: String(b.title || mutNames(mutators) || 'A straight case').slice(0, 60), blurb: String(b.blurb || '').slice(0, 300),
        };
        const prev = await currentWeek();
        await endWeek(prev);
        if (prev) c.prevId = prev.id;
        c.id = `wk${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${crypto.randomBytes(2).toString('hex')}`;
        await setDoc(`coc_challenges/${c.id}`, c);
        await setCurrent(c.id);
        if (b.announce) {
          const C = gen(seed, genOpts(true, mutators));
          await postWebhook({
            content: b.ping ? '@here' : undefined,
            allowed_mentions: { parse: b.ping ? ['everyone'] : [] },
            embeds: [{
              title: `🔎 Case of the Week: ${c.title}`, url: siteUrl() + '/?week=1', color: COLORS.tent,
              description: [`${C.victim} was found at ${C.sc.place}.`, c.blurb || null, mutatorLines(mutators), '', weekLine(c),
                c.attempts === 'one' ? '**One attempt only.**' : 'Play as often as you like; your best run counts.',
                `[Work this week’s case](${siteUrl()}/?week=1)`].filter(x => x !== null).join('\n'),
              footer: { text: 'Join the server and log in with Discord to play · /custody top' },
            }],
          }, weeklyHook());
        }
        return json({ ok: true, challenge: c });
      }
      case 'end': {
        await endWeek(await currentWeek());
        await setCurrent(null);
        return json({ ok: true });
      }
      case 'results': {
        const c = await currentWeek();
        if (!c) return json({ error: 'No Case of the Week is running.' }, 400);
        const top = await topWeek(c.id, 3);
        const C = gen(c.seed, genOpts(true, c.mutators)), K = C.sus[C.k];
        const lines = top.length ? top.map((r, i) => `${medal[i]} **${r.name}** · ${fmt(r.score)} · ${r.detail}`) : ['Nobody closed the case this week.'];
        lines.push('', `The killer was ||${K.name}, the victim’s ${K.rel.label}. The scene was ${C.stageAns === 'none' ? 'not staged' : 'staged as a ' + C.stageAns}||.`);
        await postWebhook({ embeds: [{ title: `🏆 Case of the Week results: ${c.title}`, color: COLORS.tent, description: lines.join('\n'), thumbnail: top[0] ? { url: top[0].avatar } : undefined, footer: { text: 'Chain of Custody' } }] }, weeklyHook());
        return json({ ok: true, posted: top.length });
      }
      case 'remove': {
        const uid = String(b.uid || ''); if (!/^\d{5,25}$/.test(uid)) return json({ error: 'Bad player.' }, 400);
        if (b.board === 'week') { const c = await currentWeek(); if (c) await deleteDoc(`coc_challenges/${c.id}/entries/${uid}`); }
        else if (b.board === 'cases' || b.board === 'careers') {
          const p = await getDoc(`coc_players/${uid}`);
          if (p) { if (b.board === 'cases') { delete p.bestCase; delete p.bestCaseRow; } else delete p.rep; await setDoc(`coc_players/${uid}`, p); }
        } else return json({ error: 'Bad leaderboard.' }, 400);
        return json({ ok: true });
      }
      case 'reset': {
        // Clears whole boards. Players keep their careers, play counts and history.
        if (b.confirm !== 'RESET') return json({ error: 'Type RESET to confirm.' }, 400);
        const what = (Array.isArray(b.what) ? b.what : []).filter(w => ['cases', 'careers', 'week'].includes(w));
        if (!what.length) return json({ error: 'Pick at least one leaderboard to reset.' }, 400);
        const done = {};
        if (what.includes('cases') || what.includes('careers')) {
          for (const { id, data } of await listDocs('', 'coc_players')) {
            const p = { ...data }; let changed = false;
            if (what.includes('cases') && p.bestCase != null) { delete p.bestCase; delete p.bestCaseRow; done.cases = (done.cases || 0) + 1; changed = true; }
            if (what.includes('careers') && p.rep != null) { delete p.rep; done.careers = (done.careers || 0) + 1; changed = true; }
            if (changed) await setDoc(`coc_players/${id}`, p);
          }
        }
        if (what.includes('week')) { const c = await currentWeek(); done.week = 0; if (c) for (const d of await listDocs(`coc_challenges/${c.id}`, 'entries')) { await deleteDoc(`coc_challenges/${c.id}/entries/${d.id}`); done.week++; } }
        return json({ ok: true, done });
      }
      case 'register': return json({ ok: true, registered: await registerCommands() });
      case 'test': {
        await postWebhook({ content: '✅ Chain of Custody is connected. Front pages will appear in this channel.' });
        return json({ ok: true });
      }
      case 'status': {
        const c = await currentWeek();
        return json({ ok: true, challenge: c, week: c ? await topWeek(c.id, 10) : [], cases: await topCases(10), careers: await topCareers(10) });
      }
      default: return json({ error: 'Unknown action.' }, 400);
    }
  } catch (e) {
    console.error(e);
    return json({ error: e.message }, 500);
  }
};

export const config = { path: '/custody/api/admin' };
