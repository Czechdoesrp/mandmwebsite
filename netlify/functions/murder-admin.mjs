// POST /api/admin — weekly challenge controls. Only Discord accounts listed in ADMIN_IDS can use it.
import crypto from 'node:crypto';
import { json, readSession, adminIds, siteUrl, env } from '../lib/murder/util.mjs';
import { getDoc, setDoc, listDocs, deleteDoc } from '../lib/murder/firestore.mjs';
import { postWebhook, COLORS } from '../lib/murder/discord.mjs';
import { registerCommands } from '../lib/register.mjs';
import { awardWeek } from '../lib/murder/badges.mjs';
import { MUTS, currentChallenge, currentChallenges, setCurrent, topWeek, topCases, topCareers, mutatorLines, challengeLine, buildCase, fmt } from '../lib/murder/game.mjs';

const medal = ['🥇', '🥈', '🥉'];
const weeklyHook = () => env('DISCORD_WEEKLY_WEBHOOK_URL', '') || undefined;

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user || !adminIds().includes(user.id)) return json({ error: 'Admins only.' }, 403);
  let b;
  try { b = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }

  try {
    switch (b.action) {
      case 'publish': {
        const type = b.type === 'career' ? 'career' : 'case';
        const mutators = (b.mutators || []).filter(m => MUTS[m] && (type === 'career' || MUTS[m].scope === 'case')).slice(0, 4);
        const diff = [0, 1, 2].includes(b.diff) ? b.diff : 0;
        const c = { type, diff, mutators, attempts: b.attempts === 'one' ? 'one' : 'unlimited', active: true, startedAt: new Date().toISOString(), by: user.id };
        if (type === 'case') {
          const code = String(b.code || '').toUpperCase();
          if (!/^[0-9A-Z]{1,7}$/.test(code) || parseInt(code, 36) > 4294967295) return json({ error: 'That isn’t a valid case code.' }, 400);
          c.code = code;
        } else {
          c.seed = Number.isInteger(b.seed) && b.seed > 0 && b.seed <= 4294967295 ? b.seed : crypto.randomInt(1, 2 ** 32 - 1);
          c.era = [0, 1, 2].includes(b.era) ? b.era : 0;
        }
        c.title = String(b.title || mutators.map(m => MUTS[m].name).join(' + ') || (type === 'career' ? 'A straight career' : 'A straight case')).slice(0, 60);
        c.blurb = String(b.blurb || '').slice(0, 300);
        if (type === 'case') {
          c.nick = String(b.nick || '').slice(0, 40);
          // Custom suspect names: names[i] renames suspect i (in the order the case generates them). Blank keeps the generated name.
          const S = buildCase(code, mutators).suspects;
          const raw = Array.isArray(b.names) ? b.names : [];
          const names = S.map((s, i) => String(raw[i] || '').replace(/\s+/g, ' ').trim().slice(0, 40));
          if (names.some(Boolean)) {
            const fin = S.map((s, i) => names[i] || s.name), low = fin.map(n => n.toLowerCase());
            const dup = fin.find((n, i) => low.indexOf(n.toLowerCase()) !== i);
            if (dup) return json({ error: `Two suspects would both be called ${dup}. Give each suspect a different name.` }, 400);
            c.names = names;
          } else if (b.sname) {
            // older single-suspect option, still honoured if something sends it
            c.sname = String(b.sname).slice(0, 40);
            c.srole = b.srole === 'killer' ? 'killer' : 'innocent';
          }
        }
        const prev = await currentChallenge(type);
        if (prev) { await setDoc(`mm_challenges/${prev.id}`, { ...prev, active: false, endedAt: new Date().toISOString() }); try { await awardWeek({ ...prev, active: false }); } catch (err) { console.error('week badges', err); } }
        if (prev) c.prevId = prev.id;
        c.id = `wk${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${crypto.randomBytes(2).toString('hex')}`;
        await setDoc(`mm_challenges/${c.id}`, c);
        await setCurrent(type, c.id);
        if (b.announce) {
          await postWebhook({
            content: b.ping ? '@here' : undefined,
            allowed_mentions: { parse: b.ping ? ['everyone'] : [] },
            embeds: [{
              title: `🔎 This week: ${c.title}`, url: siteUrl() + '/?week=1', color: COLORS.blood,
              description: [c.nick ? `**${c.nick}** is out there.` : null, c.blurb || null, mutatorLines(mutators), '', challengeLine(c),
                c.attempts === 'one' ? '**One attempt only.**' : 'Play as often as you like; your best counts.',
                `[${type === 'career' ? 'Start this week’s career' : 'Play this week’s case'}](${siteUrl()}/?week=1)`].filter(x => x !== null).join('\n'),
              footer: { text: 'Join the server and log in with Discord to play · /case top board:This week' },
            }],
          }, null, weeklyHook());
        }
        return json({ ok: true, challenge: c });
      }
      case 'end': {
        const type = b.type === 'career' ? 'career' : 'case';
        const c = await currentChallenge(type);
        if (c) { await setDoc(`mm_challenges/${c.id}`, { ...c, active: false, endedAt: new Date().toISOString() }); try { await awardWeek({ ...c, active: false }); } catch (err) { console.error('week badges', err); } }
        await setCurrent(type, null);
        return json({ ok: true });
      }
      case 'results': {
        const c = await currentChallenge(b.type === 'career' ? 'career' : 'case');
        if (!c) return json({ error: `No ${b.type === 'career' ? 'career' : 'case'} of the week is running.` }, 400);
        const top = await topWeek(c.id, 3);
        const lines = top.length ? top.map((r, i) => `${medal[i]} **${r.name}** · ${fmt(r.score)} · ${r.detail}`) : ['Nobody finished this week.'];
        if (c.type === 'case') {
          const C = buildCase(c.code, c.mutators), ki = C.suspects.findIndex(s => s.killer), k = C.suspects[ki];
          const kname = (Array.isArray(c.names) && c.names[ki]) || (c.sname && c.srole === 'killer' ? c.sname : k.name);
          lines.push('', `The killer was ||${kname}, a ${k.occ} from ${C.districts.includes(k.district) ? k.district : 'the city'}||.`);
        }
        await postWebhook({ embeds: [{ title: `🏆 Weekly results: ${c.title}`, color: COLORS.gold, description: lines.join('\n'), thumbnail: top[0] ? { url: top[0].avatar } : undefined, footer: { text: 'Murder & Motive weekly challenge' } }] }, null, weeklyHook());
        return json({ ok: true, posted: top.length });
      }
      case 'reset': {
        // Wipe leaderboards. Players, play counts, badges and the results history stay.
        if (b.confirm !== 'RESET') return json({ error: 'Type RESET to confirm.' }, 400);
        const what = (Array.isArray(b.what) ? b.what : []).filter(w => ['cases', 'careers', 'week_case', 'week_career'].includes(w));
        if (!what.length) return json({ error: 'Pick at least one leaderboard to reset.' }, 400);
        const done = {};
        if (what.includes('cases') || what.includes('careers')) {
          const players = await listDocs('', 'mm_players');
          for (const k of ['cases', 'careers']) if (what.includes(k)) done[k] = 0;
          for (const { id, data } of players) {
            const p = { ...data }; let changed = false;
            if (what.includes('cases') && p.bestCase != null) { delete p.bestCase; delete p.bestCaseRow; done.cases++; changed = true; }
            if (what.includes('careers') && p.bestCareer != null) { delete p.bestCareer; delete p.bestCareerRow; done.careers++; changed = true; }
            if (changed) await setDoc(`mm_players/${id}`, p);
          }
        }
        for (const t of ['case', 'career']) if (what.includes('week_' + t)) {
          const c = await currentChallenge(t); done['week_' + t] = 0;
          if (c) for (const d of await listDocs(`mm_challenges/${c.id}`, 'entries')) { await deleteDoc(`mm_challenges/${c.id}/entries/${d.id}`); done['week_' + t]++; }
        }
        return json({ ok: true, done });
      }
      case 'remove': {
        // Take one player off one leaderboard.
        const uid = String(b.uid || ''); if (!/^\d{5,25}$/.test(uid)) return json({ error: 'Bad player.' }, 400);
        if (b.board === 'cases' || b.board === 'careers') {
          const p = await getDoc(`mm_players/${uid}`);
          if (p) { if (b.board === 'cases') { delete p.bestCase; delete p.bestCaseRow; } else { delete p.bestCareer; delete p.bestCareerRow; } await setDoc(`mm_players/${uid}`, p); }
        } else if (b.board === 'week_case' || b.board === 'week_career') {
          const c = await currentChallenge(b.board.slice(5));
          if (c) await deleteDoc(`mm_challenges/${c.id}/entries/${uid}`);
        } else return json({ error: 'Bad leaderboard.' }, 400);
        return json({ ok: true });
      }
      case 'register': return json({ ok: true, registered: await registerCommands() });
      case 'test': {
        await postWebhook({ content: '✅ Murder & Motive is connected. Front pages will appear in this channel.' });
        return json({ ok: true });
      }
      case 'status': {
        const cs = await currentChallenges();
        return json({ ok: true, challenges: cs, tops: { case: cs.case ? await topWeek(cs.case.id, 10) : [], career: cs.career ? await topWeek(cs.career.id, 10) : [] }, allTime: { cases: await topCases(10), careers: await topCareers(10) } });
      }
      default: return json({ error: 'Unknown action.' }, 400);
    }
  } catch (e) {
    console.error(e);
    return json({ error: e.message }, 500);
  }
};

export const config = { path: '/murder/api/admin' };
