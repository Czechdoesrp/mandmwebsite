// Discord helpers: webhook posts (with an optional image), slash-command signature checks, command registration.
import crypto from 'node:crypto';
import { env, siteUrl } from './util.mjs';

export const API = 'https://discord.com/api/v10';

/** Post to a channel webhook. file = { name, type, buffer } to attach an image. */
export async function postWebhook(payload, file, url = env('DISCORD_WEBHOOK_URL')) {
  const body = { username: 'The Courier', allowed_mentions: { parse: [] }, ...payload };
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
  if (!r.ok) throw new Error(`Discord webhook failed (${r.status}): ${(await r.text()).slice(0, 200)}`);
  return r.json();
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
  name: 'neighbor',
  description: 'Nice Quiet Neighbor: the game, the leaderboard, and this week’s challenge',
  options: [
    { type: 1, name: 'play', description: 'Get the link to play' },
    { type: 1, name: 'top', description: 'Top ten scores', options: [
      { type: 3, name: 'board', description: 'Which leaderboard', required: false,
        choices: [{ name: 'All time', value: 'all' }, { name: 'This week', value: 'week' }] }] },
    { type: 1, name: 'me', description: 'Your best score' },
    { type: 1, name: 'week', description: 'This week’s challenge' },
    { type: 1, name: 'badges', description: 'Badges you (or someone else) have earned', options: [
      { type: 6, name: 'player', description: 'Whose badges to show', required: false }] },
  ],
}];

/** Register the /neighbor command in your server. Uses the app's own credentials, so no bot token is needed. */
// Slash commands are registered for both games at once in ../register.mjs.

export const playUrl = () => siteUrl() + '/';
export const COLORS = { teal: 0x2d6a64, brick: 0xa7392d, mustard: 0xd8a137, night: 0x1b2131 };
