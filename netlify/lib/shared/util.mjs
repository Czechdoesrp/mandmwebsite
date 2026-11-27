// Helpers shared by the whole site: environment, JSON responses, cookies, and the one Discord login
// both games use. Each game's own util.mjs adds a prefixed env() and its own siteUrl().
import crypto from 'node:crypto';

export const SESSION_COOKIE = 'bta_session';

/** Plain environment variable, e.g. env('SESSION_SECRET'). */
export const env = (k, fallback) => {
  const v = process.env[k];
  if (v === undefined || v === '') {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing environment variable ${k}. Add it in Netlify: Site configuration > Environment variables.`);
  }
  return v;
};

// Settings that point at one game's own channels (webhooks). Everything else, including the one
// Discord app that handles login and every slash command, is shared.
const GAME_KEYS = new Set(['DISCORD_WEBHOOK_URL', 'DISCORD_WEEKLY_WEBHOOK_URL', 'BADGE_WEBHOOK_URL']);
/** env() for one game: its webhooks read PREFIX_NAME (e.g. NQN_DISCORD_WEBHOOK_URL), everything else reads NAME. */
export const gameEnv = prefix => (k, fallback) => env(GAME_KEYS.has(k) ? `${prefix}_${k}` : k, fallback);

/** The site's address, e.g. https://beyondthealibi.com (Netlify's primary domain). */
export const siteRoot = () => (process.env.URL || 'http://localhost:8888').replace(/\/$/, '');
export const adminIds = () => (process.env.ADMIN_IDS || '').split(',').map(s => s.trim()).filter(Boolean);

export function json(data, status = 200, headers = {}) {
  const h = new Headers({ 'content-type': 'application/json', 'cache-control': 'no-store', ...headers });
  return new Response(JSON.stringify(data), { status, headers: h });
}

export function getCookie(req, name) {
  const raw = req.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > -1 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}
export function cookie(name, value, maxAge) {
  const secure = siteRoot().startsWith('https') ? '; Secure' : '';
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

const b64u = buf => Buffer.from(buf).toString('base64url');
const hmac = data => crypto.createHmac('sha256', env('SESSION_SECRET')).update(data).digest('base64url');

export function signSession(payload, days = 30) {
  const body = b64u(JSON.stringify({ ...payload, exp: Date.now() + days * 864e5 }));
  return `${body}.${hmac(body)}`;
}
export function readSession(req) {
  const tok = getCookie(req, SESSION_COOKIE);
  if (!tok || !tok.includes('.')) return null;
  const [body, sig] = tok.split('.');
  const good = hmac(body);
  if (!sig || sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  try {
    const s = JSON.parse(Buffer.from(body, 'base64url').toString());
    return s.exp > Date.now() ? s : null;
  } catch { return null; }
}

export const avatarUrl = (id, hash) => hash
  ? `https://cdn.discordapp.com/avatars/${id}/${hash}.png?size=128`
  : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(id) >> 22n) % 6n)}.png`;
