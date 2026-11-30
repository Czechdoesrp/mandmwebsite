import { json, readContent } from "../lib/site/common.mjs";

// GET /api/pages -> which public pages are switched on, plus the Discord invite.
// Read by netlify/edge-functions/page-switch.js on every page view, so it's kept tiny and cached briefly.
export default async () => {
  const c = await readContent();
  return json({ pages: c.pages, invite: c.socials.discord || "https://discord.gg/murderandmotive" }, 200, {
    "cache-control": "public, max-age=0, must-revalidate",
    "netlify-cdn-cache-control": "public, s-maxage=10, stale-while-revalidate=30",
  });
};

export const config = { path: "/api/pages" };
