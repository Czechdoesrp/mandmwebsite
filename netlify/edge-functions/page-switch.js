// Page on/off switches (set in /admin → Pages).
// Runs in front of the home page and each game page:
//   - switched-off page  -> a "closed for now" page (status 503), unless you're signed in to /admin
//                           (with the password, or logged in with Discord as an admin)
//   - home page          -> hides links to switched-off games
// If the settings can't be read, pages stay open, so a hiccup never takes the site down.

const GAMES = {
  murder: "Murder & Motive",
  neighbor: "Nice Quiet Neighbor",
  custody: "Chain of Custody",
  family: "Family Business",
  deaddrop: "Dead Drop",
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function pageKey(pathname) {
  const seg = pathname.split("/")[1] || "";
  return seg === "" || seg === "index.html" ? "home" : seg;
}

async function readSwitches(url) {
  try {
    const r = await fetch(new URL("/api/pages", url), { signal: AbortSignal.timeout(3000) });
    if (!r.ok) return null;
    const d = await r.json();
    return d && d.pages ? d : null;
  } catch {
    return null;
  }
}

// /admin sets the bta_preview cookie to sha256("bta-preview:" + password) when you sign in,
// so you can still open switched-off pages to check them.
async function isAdminPreview(req) {
  const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)bta_preview=([0-9a-f]{64})/);
  const pw = (globalThis.Netlify && Netlify.env.get("ADMIN_PASSWORD")) || "";
  if (!m || !pw) return false;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("bta-preview:" + pw));
  const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  let diff = 0;
  for (let i = 0; i < 64; i++) diff |= hex.charCodeAt(i) ^ m[1].charCodeAt(i);
  return diff === 0;
}

// Admins logged in with Discord (the site-wide bta_session cookie, user listed in ADMIN_IDS) can open closed pages too,
// so the game tabs in /admin keep working while a game is switched off.
async function isDiscordAdmin(req) {
  try {
    const m = (req.headers.get("cookie") || "").match(/(?:^|;\s*)bta_session=([^;]+)/);
    const secret = (globalThis.Netlify && Netlify.env.get("SESSION_SECRET")) || "";
    if (!m || !secret) return false;
    const [body, sig] = decodeURIComponent(m[1]).split(".");
    if (!body || !sig) return false;
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
    const good = btoa(String.fromCharCode(...mac)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    if (good.length !== sig.length) return false;
    let diff = 0;
    for (let i = 0; i < good.length; i++) diff |= good.charCodeAt(i) ^ sig.charCodeAt(i);
    if (diff) return false;
    const s = JSON.parse(atob(body.replace(/-/g, "+").replace(/_/g, "/")));
    const ids = ((globalThis.Netlify && Netlify.env.get("ADMIN_IDS")) || "").split(",").map((x) => x.trim()).filter(Boolean);
    return s.exp > Date.now() && ids.includes(String(s.id));
  } catch {
    return false;
  }
}

function closedPage(key, s) {
  const isHome = key === "home";
  const name = isHome ? "Beyond the Alibi" : GAMES[key];
  const title = isHome ? "We'll be right back" : `${name} is closed for now`;
  const line = isHome
    ? "The site is taking a short break. The community is still going strong in the Discord."
    : "This game is taking a short break. Check back soon, and catch up with everyone in the Discord in the meantime.";
  const home = !isHome && s.pages.home !== false ? `<a class="btn ghost" href="/">Back to Beyond the Alibi</a>` : "";
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)} · Beyond the Alibi</title>
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link href="https://fonts.googleapis.com/css2?family=IM+Fell+English+SC&family=Libre+Franklin:wght@400;600;700&family=Oswald:wght@600;700&family=Special+Elite&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
<style>
  .closed{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;padding:40px 16px}
  .closed img{width:min(520px,100%);height:auto}
  .closed .tag{font-family:var(--f-tape);font-weight:700;letter-spacing:.24em;text-transform:uppercase;font-size:13px;background:var(--tape);color:var(--tape-ink);padding:6px 14px}
  .closed h1{font-family:var(--f-display);font-weight:400;font-size:clamp(30px,6vw,46px);line-height:1.05;margin:0;max-width:18ch}
  .closed p{font-family:var(--f-type);color:var(--paper);max-width:46ch;margin:0}
  .closed .acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:6px}
  .closed .btn{display:inline-block;padding:12px 18px;border-radius:3px;font:700 13px var(--f-body);letter-spacing:.1em;text-transform:uppercase;text-decoration:none;background:var(--discord);color:#fff}
  .closed .btn.ghost{background:none;border:1px solid var(--rule);color:var(--bone)}
</style>
</head>
<body>
<main class="closed">
  <img src="/assets/logo-800.webp" width="800" height="267" alt="Beyond The Alibi .com">
  <span class="tag">Closed for now</span>
  <h1>${esc(title)}</h1>
  <p>${esc(line)}</p>
  <div class="acts"><a class="btn" href="${esc(s.invite)}" target="_blank" rel="noopener">Join the Discord</a>${home}</div>
</main>
</body>
</html>`;
  return new Response(html, {
    status: 503,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "3600" },
  });
}

async function rewrite(context, fn) {
  const res = await context.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const html = fn(await res.text());
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  headers.delete("etag");
  headers.set("cache-control", "no-store");
  return new Response(html, { status: res.status, headers });
}

export default async (req, context) => {
  const url = new URL(req.url);
  const key = pageKey(url.pathname);
  const s = await readSwitches(url);
  if (!s) return; // couldn't read settings: leave the page as it is

  const off = s.pages[key] === false;
  if (off && !(await isAdminPreview(req)) && !(await isDiscordAdmin(req))) return closedPage(key, s);

  const hiddenGames = Object.keys(GAMES).filter((g) => s.pages[g] === false);
  const banner = off
    ? `<div style="position:fixed;left:0;right:0;bottom:0;z-index:2147483647;background:#e2b33a;color:#16120a;font:600 14px/1.4 Arial,sans-serif;text-align:center;padding:8px 16px">This page is switched off. Only you can see it because you're signed in to admin.</div>`
    : "";

  if (key === "home" && (hiddenGames.length || banner)) {
    const sel = hiddenGames.map((g) => `[data-page="${g}"]`);
    if (hiddenGames.length === Object.keys(GAMES).length) sel.push('[data-page="games"]');
    const css = sel.length ? `<style>${sel.join(",")}{display:none!important}</style>` : "";
    return rewrite(context, (h) => h.replace("</head>", css + "</head>").replace("</body>", banner + "</body>"));
  }
  if (banner) return rewrite(context, (h) => h.replace("</body>", banner + "</body>"));
  // otherwise fall through to the normal page
};

export const config = {
  path: [
    "/", "/index.html",
    "/murder", "/murder/", "/murder/index.html",
    "/neighbor", "/neighbor/", "/neighbor/index.html",
    "/custody", "/custody/", "/custody/index.html",
    "/family", "/family/", "/family/index.html",
    "/deaddrop", "/deaddrop/", "/deaddrop/index.html",
    "/deaddrop/3d", "/deaddrop/3d/", "/deaddrop/3d/index.html",
  ],
};
