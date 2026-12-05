// Starts Discord login for the Dead Drop admin panel.
const crypto = require("crypto");
const { siteUrl } = require("../lib/dd");

exports.handler = async (event) => {
  const state = crypto.randomBytes(16).toString("hex");
  const redirect = `${siteUrl(event)}/.netlify/functions/dd-auth-callback`;
  const url = new URL("https://discord.com/oauth2/authorize");
  url.searchParams.set("client_id", process.env.DISCORD_CLIENT_ID || "");
  url.searchParams.set("redirect_uri", redirect);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "identify");
  url.searchParams.set("state", state);
  url.searchParams.set("prompt", "none");
  return {
    statusCode: 302,
    headers: {
      location: url.toString(),
      "set-cookie": `dd_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      "cache-control": "no-store",
    },
    body: "",
  };
};
