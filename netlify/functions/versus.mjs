// Killer vs Detective: online two-player games, one turn at a time, tied to Discord logins.
//   POST /api/versus/new   { role: 'killer'|'detective'|'random', weeks, bodies } → { id }
//   POST /api/versus/join  { id }                     → { id, role }
//   GET  /api/versus/mine                              → { games: [{ id, label, status, yourTurn }] }
//   GET  /api/versus/game?id=…                         → { role, view, rev, opponent, waiting, invite }
//   GET  /api/versus/game?id=…&peek=1                  → { rev, waiting }   (cheap "has anything changed?" check)
//   POST /api/versus/move  { id, rev, action }          → { view, rev }  or 409 if the game moved on
//
// Each game is one Firestore document at kvd_games/{id}. The full game (including the killer's identity and every
// piece of evidence) lives only there; each player is sent view(state, theirRole), which leaves out the other side's secrets.
// kvd_players/{discordId} keeps a short list of that player's games for the "Your cases" list.
// Optional: KVD_DISCORD_WEBHOOK_URL (a channel webhook) pings the player whose turn it is.
import crypto from 'node:crypto';
import { json, readSession, siteRoot } from '../lib/shared/util.mjs';
import { getDoc, setDoc, createDoc } from '../lib/shared/firestore.mjs';
import { newGame, act, view, summary } from '../../public/versus/engine.js';

const GAMES = 'kvd_games', PLAYERS = 'kvd_players', KEEP = 25;
const gameUrl = id => `${siteRoot()}/versus/?g=${id}`;
const inviteUrl = id => `${siteRoot()}/versus/?join=${id}`;
const roleOf = (g, uid) => (g.killer && g.killer.id === uid ? 'killer' : g.detective && g.detective.id === uid ? 'detective' : null);
const other = r => (r === 'killer' ? 'detective' : 'killer');
const me = s => ({ id: s.id, name: s.name || 'Someone', avatar: s.avatar || '' });

async function remember(uid, id) {
  const doc = (await getDoc(`${PLAYERS}/${uid}`)) || { games: [] };
  const games = [id, ...(doc.games || []).filter(x => x !== id)].slice(0, KEEP);
  await setDoc(`${PLAYERS}/${uid}`, { games });
}

async function save(g, state) {
  g.state = JSON.stringify(state);
  g.turn = state.result ? null : state.turn;
  g.over = !!state.result;
  g.status = summary(state);
  g.week = state.week;
  g.updatedAt = new Date().toISOString();
  await setDoc(`${GAMES}/${g.id}`, g);
}

async function ping(g, role, text) {
  const url = process.env.KVD_DISCORD_WEBHOOK_URL, who = g[role];
  if (!url || !who) return;
  try {
    await fetch(url, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ username: 'Killer vs Detective', content: `<@${who.id}> ${text}\n${gameUrl(g.id)}`, allowed_mentions: { users: [who.id] } }),
    });
  } catch (e) { console.error('versus ping failed', e); }
}

export default async (req) => {
  const url = new URL(req.url);
  const action = url.pathname.split('/').pop();
  const s = readSession(req);
  if (!s) return json({ error: 'Log in with Discord to play online.' }, 401);
  if (s.member === false) return json({ error: 'Join the Discord server to play online.' }, 403);

  if (action === 'mine' && req.method === 'GET') {
    const doc = await getDoc(`${PLAYERS}/${s.id}`);
    const ids = (doc && doc.games) || [];
    const all = await Promise.all(ids.map(id => getDoc(`${GAMES}/${id}`).catch(() => null)));
    const games = all.filter(Boolean).map(g => {
      const role = roleOf(g, s.id), opp = g[other(role)];
      return {
        id: g.id, role, over: !!g.over, updatedAt: g.updatedAt,
        label: `${role === 'killer' ? 'Killer' : 'Detective'} vs ${opp ? opp.name : '(waiting for someone to join)'}`,
        status: !opp ? 'Invite not used yet' : g.over ? g.status : g.turn === role ? 'Your move' : 'Their move',
        yourTurn: !!opp && !g.over && g.turn === role,
      };
    });
    return json({ games });
  }

  if (action === 'game' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const g = /^[a-z0-9]{6,20}$/.test(id) && await getDoc(`${GAMES}/${id}`);
    if (!g) return json({ error: 'That game doesn’t exist.' }, 404);
    const role = roleOf(g, s.id), waiting = !g.killer || !g.detective;
    if (url.searchParams.get('peek') === '1') return json({ rev: g.rev, waiting });
    if (!role) return json({ role: null, open: waiting });
    const state = JSON.parse(g.state);
    return json({ role, view: view(state, role), rev: g.rev, opponent: g[other(role)] ? g[other(role)].name : null, waiting, invite: waiting ? inviteUrl(g.id) : null });
  }

  if (req.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
  let body = {};
  try { body = await req.json(); } catch {}

  if (action === 'new') {
    let role = body.role;
    if (role !== 'killer' && role !== 'detective') role = Math.random() < .5 ? 'killer' : 'detective';
    const state = newGame({ weeks: body.weeks, bodies: body.bodies });
    let id;
    for (let i = 0; i < 5; i++) {
      id = crypto.randomBytes(8).toString('base64url').replace(/[^a-zA-Z0-9]/g, '').toLowerCase().slice(0, 10).padEnd(10, '0');
      const g = { id, createdAt: new Date().toISOString(), rev: 0, killer: role === 'killer' ? me(s) : null, detective: role === 'detective' ? me(s) : null };
      g.state = JSON.stringify(state); g.turn = state.turn; g.over = false; g.status = summary(state); g.week = 1; g.updatedAt = g.createdAt;
      if (await createDoc(GAMES, id, g)) break;
      id = null;
    }
    if (!id) return json({ error: 'Couldn’t start a game. Try again.' }, 500);
    await remember(s.id, id);
    return json({ id, role, invite: inviteUrl(id) });
  }

  const id = String(body.id || '');
  const g = /^[a-z0-9]{6,20}$/.test(id) && await getDoc(`${GAMES}/${id}`);
  if (!g) return json({ error: 'That game doesn’t exist.' }, 404);

  if (action === 'join') {
    const already = roleOf(g, s.id);
    if (already) return json({ id, role: already });
    const open = !g.killer ? 'killer' : !g.detective ? 'detective' : null;
    if (!open) return json({ error: 'Both seats in that game are taken.' }, 409);
    g[open] = me(s);
    g.rev = (g.rev || 0) + 1;
    await save(g, JSON.parse(g.state));
    await remember(s.id, id);
    const state = JSON.parse(g.state);
    await ping(g, other(open), `${s.name} took the invite. ${state.turn === other(open) ? 'You’re up.' : 'They move first.'}`);
    return json({ id, role: open });
  }

  if (action === 'move') {
    const role = roleOf(g, s.id);
    if (!role) return json({ error: 'You’re not in this game.' }, 403);
    if (!g.killer || !g.detective) return json({ error: 'Wait for your opponent to join first.' }, 409);
    if (Number(body.rev) !== g.rev) return json({ error: 'The game moved on. Reloading.', conflict: true }, 409);
    const state = JSON.parse(g.state);
    const before = state.turn;
    const r = act(state, role, body.action);
    if (!r.ok) return json({ error: r.error }, 400);
    g.rev = (g.rev || 0) + 1;
    await save(g, state);
    if (state.result) {
      const t = state.result.winner === 'detective' ? 'The detective made the arrest. Game over.' : 'The killer won. Game over.';
      await ping(g, other(role), t);
    } else if (state.turn !== before) {
      await ping(g, state.turn, state.turn === 'killer' ? `Night ${state.week} in ${state.town}. Your move.` : `Morning in ${state.town}, week ${state.week}. The paper's on your desk.`);
    }
    return json({ view: view(state, role), rev: g.rev });
  }

  return json({ error: 'Not found.' }, 404);
};

export const config = { path: '/api/versus/*' };
