# Beyond the Alibi: one site, both games, one Discord app

After this move everything lives on beyondthealibi.com:

| Address | What it is |
|---|---|
| `beyondthealibi.com/` | Home page (video, Discord feed, case of the month, games) |
| `beyondthealibi.com/admin` | Site admin (password) |
| `beyondthealibi.com/murder/` | Murder & Motive |
| `beyondthealibi.com/neighbor/` | Nice Quiet Neighbor |

One Discord app, **Beyond the Alibi**, now handles everything:
- **Login** for both games (log in once, logged in everywhere)
- **Slash commands:** `/case …` and `/neighbor …`
- **The bot** that reads your updates channel for the home page feed

The old Murder & Motive app, the Nice Quiet Neighbor app, and the old feed bot all get deleted at the end (Part 8).

**Also new:** cloud saves. Progress is tied to the player's Discord account and follows them to any device. And the old netlify.app links turn into moving pages that bring players' progress along.

What doesn't change: the channel webhooks that post front pages, clippings and weekly results ("The Night Desk", "The Courier"). They belong to your channels, not to any app, so they keep working.

Plan on about 45 minutes. Do the parts in order. The old sites and bots keep working until you switch them off at the end.

---

## Part 1: Copy the settings you're keeping

In Netlify, open **Site configuration → Environment variables** on each site below and copy these to a notepad, labeled.

| From | Copy these |
|---|---|
| **Nice Quiet Neighbor** site | `DISCORD_WEBHOOK_URL`, `DISCORD_WEEKLY_WEBHOOK_URL` (if set) |
| **Murder & Motive** site | `DISCORD_WEBHOOK_URL`, `DISCORD_WEEKLY_WEBHOOK_URL` and `BADGE_WEBHOOK_URL` (if set) |
| **Either game** (they're the same) | `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `DISCORD_GUILD_ID`, `ADMIN_IDS`, `INVITE_URL` |

You don't need the old `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET` or `DISCORD_PUBLIC_KEY` values. Those belong to the apps you're deleting.

---

## Part 2: Make the Beyond the Alibi app

Go to <https://discord.com/developers/applications>.

> **Already made a "Beyond the Alibi" app from the earlier instructions?** Open it and use it here instead of making another. Do every step below that you haven't done yet.

1. Click **New Application**, name it **Beyond the Alibi**, agree to the terms, and click **Create**. You can upload your logo as its icon.

2. Open **General Information** and copy two values:
   - **Application ID**: 📋 `DISCORD_CLIENT_ID`
   - **Public Key**: 📋 `DISCORD_PUBLIC_KEY`

   Leave **Interactions Endpoint URL** empty for now. It gets filled in Part 6, after the site is live.

3. Open **OAuth2**:
   - Under **Client Secret**, click **Reset Secret** and copy it right away. 📋 `DISCORD_CLIENT_SECRET`
   - Under **Redirects**, click **Add Redirect** and enter `https://beyondthealibi.com/api/auth/callback`. Click **Save Changes**.

   > If Netlify's **primary domain** for your site is `www.beyondthealibi.com`, use `https://www.beyondthealibi.com/api/auth/callback` instead. It has to match exactly.

4. Open **Bot**:
   - Click **Reset Token** and copy it. 📋 `DISCORD_BOT_TOKEN`. Never share it.
   - Turn **on** **Message Content Intent**. The home page feed needs it to read your updates channel.
   - Turn **off** **Public Bot**, so only you can add it to servers.
   - Click **Save Changes**.

5. Make up a long random password, 40 or more letters and numbers (a password manager's generator works). 📋 `SESSION_SECRET`

---

## Part 3: Add the app to your server

1. In the app, open **OAuth2 → URL Generator**.
2. Under **Scopes**, tick **bot** and **applications.commands**.
3. Under **Bot Permissions** (it appears below), tick **View Channels** and **Read Message History**.
4. Copy the **Generated URL** at the bottom and open it in your browser. Choose the **Beyond the Alibi** server and click **Authorize**.
5. If your updates channel is private, go into that channel's settings in Discord (**Permissions**) and let the **Beyond the Alibi** bot view it.

---

## Part 4: Upload the new site

Use your **existing** beyondthealibi.com GitHub repository and Netlify site. Your uploaded videos, Case of the Month and other admin content are stored on that site, so don't make a new one.

1. Unzip `beyondthealibi-site.zip` on your computer.
2. In the beyondthealibi.com repo on GitHub, delete these: `index.html`, `admin.html`, the `assets` folder, the `netlify` folder, `netlify.toml`, `package.json`, `README.md`. They're all in the new layout.
3. Click **Add file → Upload files** and drag in everything from the unzipped folder: `public`, `netlify`, `docs`, `netlify.toml`, `package.json`, `.gitignore`, `SETUP.md`. Keep the folders as they are. (`.gitignore` may be hidden on your computer; it's fine to skip it.)
4. Click **Commit changes**. Netlify redeploys on its own.

---

## Part 5: Environment variables

In Netlify, open the beyondthealibi.com site → **Site configuration → Environment variables**. For each row below, click **Add a variable → Add a single variable**. If the key already exists, click it and **Edit** the value instead.

**Shared by the whole site**

| Key | Value |
|---|---|
| `DISCORD_CLIENT_ID` | Beyond the Alibi Application ID (Part 2) |
| `DISCORD_CLIENT_SECRET` | Beyond the Alibi Client Secret (Part 2) |
| `DISCORD_PUBLIC_KEY` | Beyond the Alibi Public Key (Part 2) |
| `DISCORD_BOT_TOKEN` | Beyond the Alibi bot token (Part 2). **Replace** the old value. |
| `SESSION_SECRET` | Your random password (Part 2) |
| `DISCORD_GUILD_ID` | From your notes |
| `ADMIN_IDS` | From your notes |
| `INVITE_URL` | From your notes |
| `FIREBASE_PROJECT_ID` | From your notes |
| `FIREBASE_CLIENT_EMAIL` | From your notes |
| `FIREBASE_PRIVATE_KEY` | From your notes, the whole key including the `\n`s |

Keep these if they're already there: `ADMIN_PASSWORD`, `DISCORD_CHANNEL_ID`.

**Game channels** (webhooks from your notes, with `MM_` or `NQN_` added to the front of the name)

| Key | Value |
|---|---|
| `MM_DISCORD_WEBHOOK_URL` | Murder & Motive's `DISCORD_WEBHOOK_URL` |
| `MM_DISCORD_WEEKLY_WEBHOOK_URL` | *Optional*: Murder & Motive's weekly one |
| `MM_BADGE_WEBHOOK_URL` | *Optional*: Murder & Motive's badge one |
| `NQN_DISCORD_WEBHOOK_URL` | Nice Quiet Neighbor's `DISCORD_WEBHOOK_URL` |
| `NQN_DISCORD_WEEKLY_WEBHOOK_URL` | *Optional*: Neighbor's weekly one |

**Delete** these if you see them on this site (from earlier attempts): any key starting with `MM_DISCORD_CLIENT`, `MM_DISCORD_PUBLIC`, `NQN_DISCORD_CLIENT` or `NQN_DISCORD_PUBLIC`, and `DISCORD_INVITE` (`INVITE_URL` covers it now).

Then go to **Deploys → Trigger deploy → Deploy site**. Netlify only reads changed variables on a fresh deploy.

**Test the login:**
1. Open `beyondthealibi.com/neighbor/`, click **Log in with Discord**, and authorize **Beyond the Alibi**. You should land back in the game, logged in.
2. Open `beyondthealibi.com/murder/`. You should already be logged in.
3. Check the home page. The **Play** buttons should open the new addresses, and the Discord feed should show your updates channel.

---

## Part 6: Turn on the slash commands

1. In the Developer Portal → **Beyond the Alibi** → **General Information**, set **Interactions Endpoint URL** to `https://beyondthealibi.com/api/interactions` and click **Save Changes**.
   - If Discord won't save it, `DISCORD_PUBLIC_KEY` is wrong or you didn't redeploy after Part 5.
2. Open either game while logged in as yourself, open **Admin**, and press **Register slash commands**. It should say it registered `/case` and `/neighbor`. One press registers both games.
3. In Discord, try `/case play` and `/neighbor play`. Both should answer, as **Beyond the Alibi**, with links to the new addresses.

For a little while you'll see each command twice in Discord's menu: once from the old app and once from Beyond the Alibi. The old ones disappear in Part 8.

---

## Part 7: Check the channel posts

In each game's **Admin** panel, press **Send a test message**. It should post to that game's channel as before. If nothing posts, the `MM_…` or `NQN_…` webhook variable is missing or wrong.

---

## Part 8: Delete the old bots and apps

Only do this once Parts 5–7 all work.

**1. Remove the old bots from your server.** In Discord, open **Server Settings → Integrations**. For each of these, open it and click **Remove Integration** (or kick the bot from the member list):
- **Murder & Motive** (the old game app)
- **Nice Quiet Neighbor** (the old game app)
- The old bot that used to run the home page feed, whatever you named it

Keep **Beyond the Alibi**. Leave the **Webhooks** section alone: those are the channel posters, and they're still in use.

**2. Delete the old apps.** Go to <https://discord.com/developers/applications>. For each old app (Murder & Motive, Nice Quiet Neighbor, the old feed bot): open it → **General Information** → scroll to the bottom → **Delete App** → confirm with the code Discord asks for.

**3. Check it.** In Discord, type `/`. You should see `/case` and `/neighbor` once each, both from Beyond the Alibi.

---

## Part 9: Turn the old sites into moving pages

Unzip `old-sites.zip`. You get two folders, `nicequietneighbor` and `murderandmotives`.

1. Open the old **Nice Quiet Neighbor** repository on GitHub, delete everything in it, upload the three files from the `nicequietneighbor` folder (`index.html`, `_redirects`, `netlify.toml`), and commit.
2. Do the same for the old **Murder & Motive** repository with the `murderandmotives` folder.
3. On both old Netlify sites, delete all the environment variables. Those sites don't need any now.
4. Test: open `nicequietneighbor.netlify.app` and `murderandmotives.netlify.app`. Each shows "has moved" for a moment, then lands on the new address.

Leave both old sites up for good so old links in Discord and TikTok keep working. If a player opens an old link in the browser they used to play on, the moving page brings their progress along and adds it to their cloud save.

---

## Part 10: Update your links

Change these to `beyondthealibi.com/murder/` and `beyondthealibi.com/neighbor/`:
- Your TikTok link in bio
- Pinned messages and channel descriptions in Discord
- Anywhere else you've posted the netlify.app addresses

---

## Part 11: Final check

1. Play a bit of each game on your phone while logged in.
2. Open the same game on your computer and log in. Your progress should be there.
3. Finish a case and a life. The front page and the clipping should post to their channels.
4. Run `/case top` and `/neighbor me` in Discord.

---

## How cloud saves work

- **What's saved:** everything each game keeps on the device. For Neighbor: current life, hall of fame, badges, settings. For Murder & Motive: saved case, career, stats, archive, badges, settings. The "post your last result?" note stays on the device it happened on.
- **When:** the save downloads when the game opens. While playing it uploads at most every 30 seconds, and again whenever the tab is hidden or closed.
- **Where:** Firestore, at `bta_saves/{game}_{discordId}`. Only the site's functions can touch it. There's nothing to set up; it uses the Firebase project the games already use.
- **First visit:** if a player has no cloud save yet, whatever is on their device becomes their cloud save, including progress brought over from the old site.
- **Two devices:** the device that changed most recently wins. If a tab was left open while another device saved, a banner asks: **Use the other device's save** or **Keep this one**. The losing copy is kept on that device as a backup, so nothing is wiped outright.
- **Shared computer:** saves follow the Discord account, not the browser. Each player who logs in gets their own save.

---

## Troubleshooting

**Login doesn't work.** The redirect in **OAuth2** has to exactly match your primary domain plus `/api/auth/callback`. Also check that `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET` are from Beyond the Alibi.

**Slash commands say "This interaction failed".** The Interactions Endpoint URL must be exactly `https://beyondthealibi.com/api/interactions`, and `DISCORD_PUBLIC_KEY` must be Beyond the Alibi's.

**"Register slash commands" fails.** Make sure Part 3 is done (the app was added with **applications.commands**) and that `DISCORD_GUILD_ID` is your server's ID.

**The home page feed is empty.** **Message Content Intent** must be on (Part 2, step 4). The bot must be able to see the updates channel (Part 3, step 5). `DISCORD_BOT_TOKEN` must be the new token.

**Something says "Missing environment variable …"** (Netlify → **Logs → Functions**). Add that variable and redeploy.

**You changed a variable and nothing happened.** Go to **Deploys → Trigger deploy**.

**Progress didn't come over from the old site.** It only comes along when the player opens an old link in the same browser they used to play. If they've already played on the new site, their cloud save wins, and the old progress is kept on that device as a backup.
