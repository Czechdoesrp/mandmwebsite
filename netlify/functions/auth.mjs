// One Discord login for the whole site. Both games send players here:
//   /api/auth/login?next=/neighbor/  → Discord → /api/auth/callback → back to /neighbor/?login=ok
// Uses the "Beyond the Alibi" Discord app (DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET).
import crypto from 'node:crypto';
import { env, siteRoot, json, cookie, getCookie, signSession, readSession, avatarUrl, adminIds, SESSION_COOKIE } from '../lib/shared/util.mjs';

const API = 'https://discord.com/api/v10';
const redirectUri = () => `${siteRoot()}/api/auth/callback`;
// Only send people back to pages on this site.
const safeNext = n => (typeof n === 'string' && /^\/(?!\/)[\w\-./]*$/.test(n) ? n : '/');
const withQuery = (path, q) => path + (path.includes('?') ? '&' : '?') + q;
const back = (to, cookies = []) => {
  const h = new Headers({ location: to, 'cache-control': 'no-store' });
  cookies.forEach(c => h.append('set-cookie', c));
  return new Response(null, { status: 302, headers: h });
};

export default async (req) => {
  const url = new URL(req.url);
  const action = url.pathname.split('/').pop();
  const next = safeNext(url.searchParams.get('next'));

  if (action === 'login') {
    const state = crypto.randomBytes(16).toString('hex');
    const q = new URLSearchParams({ client_id: env('DISCORD_CLIENT_ID'), response_type: 'code', redirect_uri: redirectUri(), scope: 'identify guilds', state, prompt: 'none' });
    return back(`https://discord.com/oauth2/authorize?${q}`, [cookie('bta_state', JSON.stringify({ state, next }), 600)]);
  }

  if (action === 'callback') {
    let saved = {};
    try { saved = JSON.parse(getCookie(req, 'bta_state') || '{}'); } catch {}
    const to = safeNext(saved.next);
    const code = url.searchParams.get('code'), state = url.searchParams.get('state');
    if (!code || !state || state !== saved.state) return back(withQuery(to, 'login=failed'), [cookie('bta_state', '', 0)]);
    try {
      const t = await fetch(`${API}/oauth2/token`, {
        method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ client_id: env('DISCORD_CLIENT_ID'), client_secret: env('DISCORD_CLIENT_SECRET'), grant_type: 'authorization_code', code, redirect_uri: redirectUri() }),
      });
      const tok = await t.json();
      if (!t.ok) throw new Error(tok.error_description || 'token exchange failed');
      const auth = { authorization: `Bearer ${tok.access_token}` };
      const [u, g] = await Promise.all([fetch(`${API}/users/@me`, { headers: auth }).then(r => r.json()), fetch(`${API}/users/@me/guilds`, { headers: auth }).then(r => r.json())]);
      if (!u.id) throw new Error('no user');
      const guild = process.env.DISCORD_GUILD_ID;
      const session = {
        id: u.id, name: u.global_name || u.username, avatar: avatarUrl(u.id, u.avatar),
        member: !guild || (Array.isArray(g) && g.some(x => x.id === guild)), admin: adminIds().includes(u.id),
      };
      return back(withQuery(to, 'login=ok'), [cookie(SESSION_COOKIE, signSession(session), 30 * 86400), cookie('bta_state', '', 0)]);
    } catch (e) {
      console.error('login error', e);
      return back(withQuery(to, 'login=failed'), [cookie('bta_state', '', 0)]);
    }
  }

  if (action === 'me') {
    const s = readSession(req);
    return json({ user: s ? { id: s.id, name: s.name, avatar: s.avatar, member: s.member, admin: adminIds().includes(s.id) } : null, invite: process.env.INVITE_URL || process.env.DISCORD_INVITE || null });
  }

  if (action === 'logout') return back(next, [cookie(SESSION_COOKIE, '', 0)]);
  return json({ error: 'Not found' }, 404);
};

export const config = { path: '/api/auth/*' };
