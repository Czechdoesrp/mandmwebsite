# BeyondTheAlibi.com: site admin

> **Note:** the Discord bot is now the **Beyond the Alibi** app from `SETUP.md`, so skip the "Discord bot" section below. Everything else here still applies.

- `/` home page: video, Discord #updates feed, game links
- `/admin` admin panel: change the home page video (YouTube link, upload, or original trailer)

## Netlify environment variables
Site configuration → Environment variables:

| Name | Value |
|---|---|
| `ADMIN_PASSWORD` | the password for /admin |
| `DISCORD_BOT_TOKEN` | your Discord bot's token |
| `DISCORD_CHANNEL_ID` | the ID of the #updates channel |
| `DISCORD_INVITE` | optional, defaults to https://discord.gg/murderandmotive |

Redeploy after changing these (Deploys → Trigger deploy → Deploy site).

## Discord bot
1. discord.com/developers/applications → New Application → Bot → Reset Token → copy it.
2. On the Bot page, turn on **Message Content Intent**.
3. OAuth2 → URL Generator → scope `bot`, permissions **View Channels** + **Read Message History** → open the link and add it to your server.
4. In Discord, User Settings → Advanced → Developer Mode on. Right-click #updates → Copy Channel ID.

Posts show up on the site within about a minute.

## Admin page sections (beyondthealibi.com/admin)
- **Pages**: an on/off tick box for the home page and each game (Murder & Motive, Nice Quiet Neighbor, Chain of Custody, Family Business). Untick one and press "Save pages": within about 15 seconds that game's links and Hall of Fame tab disappear from the home page, and anyone who opens it directly sees a "closed for now" note with a Join the Discord button. Tick it again to bring it back. While you're signed in to /admin in the same browser you can still open closed pages (a yellow bar at the bottom reminds you); press Lock to see what visitors see. Closing a page doesn't stop its Discord slash commands or its weekly challenge. Handled by `netlify/edge-functions/page-switch.js`, which reads `/api/pages`; if the settings can't be read, pages stay open.
- **Video**: YouTube link, upload, or the original trailer.
- **Case of the Month**: name, stamp, location, years, summary, photo, Discord thread link. Tick "Show on the home page" to publish.
- **On the Docket**: add, edit and delete events. Times are entered in your time zone and shown in each visitor's.
- **Hall of Fame**: connects to each game's Firebase leaderboard (project ID, collection path, name field, score field). Use "Test connection" before saving. Your Firestore rules must allow public reads of that collection. There are four slots: Murder & Motive, Nice Quiet Neighbor, Chain of Custody and Family Business. The last two come pre-filled with their weekly boards (`coc_challenges/{active}/entries` and `fb_challenges/{active}/entries`, score field `score`). For all-time bests use `coc_players` / `bestCase` or `fb_players` / `bestScore`. When no weekly challenge is running, that tab shows "No scores yet" instead of an error.
- **Who we are**: heading, community description and the "Our code" rules (one per line).
- **Social links**: TikTok, YouTube, Instagram, X, Twitch. Blank ones are hidden.

Sections with nothing in them stay hidden on the home page.

## Closing a Dead Drop case
/admin > Dead Drop: each published case has a **Close case** button (also under the case's Check & publish tab). Tap it twice to end play for everyone, in text and 3D. The case stays listed for players, marked Closed, with its evidence sealed; the server refuses answers. Earned badges stay on profiles. **Reopen** brings it back and players keep their progress. Unpublish hides a case completely.
