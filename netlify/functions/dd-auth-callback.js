// Discord sends you back here after login. Only IDs in DD_ADMIN_DISCORD_IDS get an admin session.
import { siteUrl, parseCookies, adminIds, sessionCookie } from "../lib/dd.js";

function page(msg) {
  return {
    statusCode: 403,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    body: `<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#0c0b0b;color:#e9e3dc;font-family:system-ui;padding:40px;text-align:center"><h2>Dead Drop Admin</h2><p>${msg}</p><p><a style="color:#c8312b" href="/deaddrop/">Back to Dead Drop</a></p></body>`,
  };
}

export const handler = async (event) => {
  const q = event.queryStringParameters || {};
  const cookies = parseCookies(event);
  if (!q.code || !q.state || q.state !== cookies.dd_state) return page("Login expired or was interrupted. Try again from the admin page.");

  const base = siteUrl(event);
  try {
    const tokRes = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID || "",
        client_secret: process.env.DISCORD_CLIENT_SECRET || "",
        grant_type: "authorization_code",
        code: q.code,
        redirect_uri: `${base}/.netlify/functions/dd-auth-callback`,
      }),
    });
    if (!tokRes.ok) return page("Discord didn't accept the login. Check the client ID, secret, and redirect URL.");
    const tok = await tokRes.json();
    const meRes = await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${tok.access_token}` } });
    if (!meRes.ok) return page("Couldn't read your Discord profile.");
    const me = await meRes.json();
    if (!adminIds().includes(String(me.id))) return page(`This Discord account (${me.username}) isn't an admin.`);
    return {
      statusCode: 302,
      multiValueHeaders: {
        "set-cookie": [
          sessionCookie({ id: me.id, name: me.global_name || me.username }),
          "dd_state=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0",
        ],
      },
      headers: { location: "/deaddrop/admin/", "cache-control": "no-store" },
      body: "",
    };
  } catch (e) {
    return page("Something went wrong talking to Discord. Try again.");
  }
};
