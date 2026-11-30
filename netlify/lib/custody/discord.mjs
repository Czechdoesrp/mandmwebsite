// Discord helpers for Chain of Custody: webhook posts and the /custody command (registered with the other games in ../register.mjs).
import crypto from 'node:crypto';
import { env, siteUrl } from './util.mjs';


const HOOK = /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+/;
/** Post to a channel webhook. */
export async function postWebhook(payload, url = env('DISCORD_WEBHOOK_URL')) {
  url = String(url || '').trim();
  if (!HOOK.test(url)) throw new Error('That webhook address isn’t a Discord webhook. It should start with https://discord.com/api/webhooks/ — copy it from the channel’s Edit Channel → Integrations → Webhooks → Copy Webhook URL, put it in COC_DISCORD_WEBHOOK_URL in Netlify, and redeploy.');
  const body = { username: 'Harbor City Ledger', allowed_mentions: { parse: [] }, ...payload };
  const r = await fetch(url + (url.includes('?') ? '&' : '?') + 'wait=true', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const text = await r.text();
  if (r.status === 404 || r.status === 401) throw new Error('Discord says that webhook no longer exists. Make a new one in the channel, update the webhook address in Netlify, and redeploy.');
  if (!r.ok) throw new Error(`Discord webhook failed (${r.status}): ${text.slice(0, 200)}`);
  try { return JSON.parse(text); } catch { throw new Error('Discord answered with a web page instead of a webhook reply. Check that the webhook address in Netlify is the one from Copy Webhook URL.'); }
}

/** Check that a slash-command request really came from Discord (Ed25519 signature). */
export function verifyInteraction(rawBody, signature, timestamp) {
  if (!signature || !timestamp) return false;
  try {
    const key = crypto.createPublicKey({
      key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), Buffer.from(env('DISCORD_PUBLIC_KEY'), 'hex')]),
      format: 'der', type: 'spki',
    });
    return crypto.verify(null, Buffer.from(timestamp + rawBody), key, Buffer.from(signature, 'hex'));
  } catch { return false; }
}

export const COMMANDS = [{
  name: 'custody',
  description: 'Chain of Custody: the game, the leaderboards, and the Case of the Week',
  options: [
    { type: 1, name: 'play', description: 'Get the link to play' },
    { type: 1, name: 'top', description: 'Top ten', options: [
      { type: 3, name: 'board', description: 'Which leaderboard', required: false,
        choices: [{ name: 'Case of the Week', value: 'week' }, { name: 'Best cases', value: 'cases' }, { name: 'Careers', value: 'careers' }] }] },
    { type: 1, name: 'me', description: 'Your rank, rep and best case' },
    { type: 1, name: 'week', description: 'This week’s case' },
  ],
}];

export const playUrl = () => siteUrl() + '/';
export const COLORS = { ink: 0x11304a, tent: 0xf5c518, red: 0xb8322b, green: 0x1d7a46 };
