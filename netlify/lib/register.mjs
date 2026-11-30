// Registers every slash command (/case, /neighbor, /family and /custody) on the one Beyond the Alibi Discord app.
// Discord replaces an app's whole command list on each registration, so both games' commands
// always go up together. Either game's admin "Register commands" button calls this.
import { env } from './shared/util.mjs';
import { COMMANDS as MURDER } from './murder/discord.mjs';
import { COMMANDS as NEIGHBOR } from './neighbor/discord.mjs';
import { COMMANDS as FAMILY } from './family/discord.mjs';
import { COMMANDS as CUSTODY } from './custody/discord.mjs';

const API = 'https://discord.com/api/v10';

export async function registerCommands() {
  const id = env('DISCORD_CLIENT_ID');
  const t = await fetch(`${API}/oauth2/token`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', authorization: 'Basic ' + Buffer.from(`${id}:${env('DISCORD_CLIENT_SECRET')}`).toString('base64') },
    body: new URLSearchParams({ grant_type: 'client_credentials', scope: 'applications.commands.update' }),
  });
  const tj = await t.json();
  if (!t.ok) throw new Error('Could not get Discord app token: ' + (tj.error_description || tj.error || t.status));
  const r = await fetch(`${API}/applications/${id}/guilds/${env('DISCORD_GUILD_ID')}/commands`, {
    method: 'PUT', headers: { authorization: `Bearer ${tj.access_token}`, 'content-type': 'application/json' }, body: JSON.stringify([...MURDER, ...NEIGHBOR, ...FAMILY, ...CUSTODY]),
  });
  const rj = await r.json();
  if (!r.ok) throw new Error(`Discord refused the commands (${r.status}): ${rj.message || ''}. Has the app been added to your server with the install link?`);
  return rj.map(c => '/' + c.name);
}
