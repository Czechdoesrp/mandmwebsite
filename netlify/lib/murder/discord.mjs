// Discord helpers: webhook posts (with an optional image), slash-command signature checks, command registration.
import crypto from 'node:crypto';
import { env, siteUrl } from './util.mjs';

export const API = 'https://discord.com/api/v10';

/** Post to a channel webhook. file = { name, type, buffer } to attach an image. */
const HOOK = /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+/;
export async function postWebhook(payload, file, url = env('DISCORD_WEBHOOK_URL')) {
  url = String(url).trim();
  if (!HOOK.test(url)) throw new Error('That webhook address isn’t a Discord webhook. It should start with https://discord.com/api/webhooks/ — copy it from the channel’s Edit Channel → Integrations → Webhooks → Copy Webhook URL, update it in Netlify, and redeploy.');
  const body = { username: 'The Night Desk', allowed_mentions: { parse: [] }, ...payload };
  let init;
  if (file) {
    const fd = new FormData();
    fd.append('payload_json', JSON.stringify({ ...body, attachments: [{ id: 0, filename: file.name }] }));
    fd.append('files[0]', new Blob([file.buffer], { type: file.type }), file.name);
    init = { method: 'POST', body: fd };
  } else {
    init = { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
  }
  const r = await fetch(url + (url.includes('?') ? '&' : '?') + 'wait=true', init);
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
  name: 'case',
  description: 'Murder & Motive: the game, the leaderboards, and this week’s challenge',
  options: [
    { type: 1, name: 'play', description: 'Get the link to play' },
    { type: 1, name: 'top', description: 'Top ten scores', options: [
      { type: 3, name: 'board', description: 'Which leaderboard', required: false,
        choices: [{ name: 'Careers', value: 'careers' }, { name: 'Single cases', value: 'cases' }, { name: 'Case of the week', value: 'week_case' }, { name: 'Career of the week', value: 'week_career' }] }] },
    { type: 1, name: 'me', description: 'Your best career and best case' },
    { type: 1, name: 'week', description: 'This week’s challenge' },
    { type: 1, name: 'badges', description: 'Achievements: yours or someone else’s', options: [
      { type: 6, name: 'user', description: 'Whose badges (leave blank for yours)', required: false }] },
  ],
}];

/** Register the /case command in your server. Uses the app's own credentials, so no bot token is needed. */
// Slash commands are registered for both games at once in ../register.mjs.

export const playUrl = () => siteUrl() + '/';
export const COLORS = { blood: 0x8f0d17, bone: 0xefe7da, gold: 0xc9a227, ink: 0x14110f, green: 0x2f8f5b };
