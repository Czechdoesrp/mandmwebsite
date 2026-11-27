// This game's view of the shared helpers. Its webhooks use MM_ settings (e.g. MM_DISCORD_WEBHOOK_URL);
// the Discord app, login, Firebase and admins are shared with the rest of the site.
import { gameEnv, siteRoot } from '../shared/util.mjs';
export { json, getCookie, cookie, signSession, readSession, avatarUrl, adminIds } from '../shared/util.mjs';

export const env = gameEnv('MM');
/** Where this game lives, e.g. https://beyondthealibi.com/murder (used in Discord links). */
export const siteUrl = () => siteRoot() + '/murder';
