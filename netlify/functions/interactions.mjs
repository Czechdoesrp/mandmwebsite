// Every slash command from the Beyond the Alibi Discord app lands here
// (its "Interactions Endpoint URL" is https://beyondthealibi.com/api/interactions):
//   /case ...      → Murder & Motive
//   /neighbor ...  → Nice Quiet Neighbor
//   /family ...    → Family Business
//   /custody ...   → Chain of Custody
// Each game's handler checks Discord's signature itself.
import murder from '../lib/murder/interactions.mjs';
import neighbor from '../lib/neighbor/interactions.mjs';
import family from '../lib/family/interactions.mjs';
import custody from '../lib/custody/interactions.mjs';

export default async (req) => {
  const raw = await req.text();
  let name = '';
  try { name = JSON.parse(raw)?.data?.name || ''; } catch {}
  const handler = name === 'neighbor' ? neighbor : name === 'family' ? family : name === 'custody' ? custody : murder;   // murder also answers Discord's PING check
  return handler(new Request(req.url, { method: 'POST', headers: req.headers, body: raw }));
};

export const config = { path: '/api/interactions' };
