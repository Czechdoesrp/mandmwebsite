// Cloud saves for both games, tied to the player's Discord login.
//   GET /api/save?game=neighbor          → { rev, updatedAt, data }   (data: null if nothing saved yet)
//   GET /api/save?game=neighbor&peek=1   → { rev, updatedAt }         (cheap "has it changed?" check)
//   PUT /api/save  { game, baseRev, force, data } → { rev, updatedAt }, or 409 if another device saved first
// Saves live in Firestore at bta_saves/{game}_{discordId}. Only the Netlify functions can reach them.
import { json, readSession } from '../lib/shared/util.mjs';
import { getDoc, setDoc } from '../lib/shared/firestore.mjs';

// Which browser-storage keys belong to which game. Must match public/assets/cloud-save.js.
const GAMES = {
  neighbor: /^nqn_/,
  murder: /^(mm_|nta)/,
  family: /^fb_/,
};
const SKIP = /(_last|_preview)$/;        // per-device scratch data, never synced
const MAX_BYTES = 900_000;               // Firestore allows about 1 MB per document

const docPath = (game, uid) => `bta_saves/${game}_${uid}`;

export default async (req) => {
  const s = readSession(req);
  if (!s) return json({ error: 'Log in with Discord to use cloud saves.' }, 401);

  if (req.method === 'GET') {
    const url = new URL(req.url);
    const game = url.searchParams.get('game');
    if (!GAMES[game]) return json({ error: 'Unknown game.' }, 400);
    const doc = await getDoc(docPath(game, s.id));
    if (!doc) return json({ uid: s.id, rev: 0, updatedAt: null, data: null });
    const out = { uid: s.id, rev: doc.rev || 0, updatedAt: doc.updatedAt || null };
    if (url.searchParams.get('peek') !== '1') {
      try { out.data = JSON.parse(doc.data || 'null'); } catch { out.data = null; }
    }
    return json(out);
  }

  if (req.method === 'PUT' || req.method === 'POST') {
    const raw = await req.text();
    if (raw.length > MAX_BYTES + 2000) return json({ error: 'This save is too big for the cloud.' }, 413);
    let body;
    try { body = JSON.parse(raw); } catch { return json({ error: 'Bad request.' }, 400); }
    const { game, baseRev, force } = body || {};
    const match = GAMES[game];
    if (!match) return json({ error: 'Unknown game.' }, 400);
    const data = body.data;
    if (!data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'Bad save data.' }, 400);
    const clean = {};
    for (const [k, v] of Object.entries(data)) {
      if (!match.test(k) || SKIP.test(k) || typeof v !== 'string') continue;
      clean[k] = v;
    }
    const str = JSON.stringify(clean);
    if (Buffer.byteLength(str) > MAX_BYTES) return json({ error: 'This save is too big for the cloud.' }, 413);

    const path = docPath(game, s.id);
    const cur = await getDoc(path);
    const curRev = (cur && cur.rev) || 0;
    if (cur && !force && curRev !== Number(baseRev)) {
      return json({ error: 'Saved from another device first.', conflict: true, rev: curRev, updatedAt: cur.updatedAt || null }, 409);
    }
    const rev = curRev + 1, updatedAt = new Date().toISOString();
    await setDoc(path, { uid: s.id, name: s.name || '', game, rev, updatedAt, data: str });
    return json({ rev, updatedAt });
  }

  return json({ error: 'Method not allowed.' }, 405);
};

export const config = { path: '/api/save' };
