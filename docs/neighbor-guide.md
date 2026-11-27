> **Note:** this is the original guide from when the game had its own site. For setup, follow `SETUP.md` at the top of this folder instead. Slash commands now come from the one Beyond the Alibi app at `/api/interactions`. The sections on weekly challenges, mutators, scoring and badges still apply, with every `/api/...` address now under `/neighbor/api/...`.

# Nice Quiet Neighbor: Discord setup guide

This folder is the whole game plus its Discord features:

- **Log in with Discord** (guests can still play without it)
- **Newspaper clippings** posted to a Discord channel when a logged-in player finishes a life
- **Weekly challenges**: you pick a seed and mutators in an admin panel, everyone plays the same life, and a leaderboard tracks the best
- **`/neighbor` slash commands**: `play`, `top`, `me`, and `week`

```
public/index.html          the game
netlify/functions/         login, scores, leaderboard, admin panel, slash commands
netlify/lib/               shared code (Firebase, Discord, score rules)
netlify.toml               tells Netlify where everything is
```

There's nothing to install and no command line. You'll create three things (a Firebase database, a Discord app, and a Netlify site), copy about ten values into Netlify, and you're done. Plan on about 45 minutes the first time.

Keep a notepad open. Every value you'll need is marked with 📋 and has a name like `DISCORD_CLIENT_ID`. Write each one down as you go.

---

## Part 1: Put the game on GitHub and Netlify

You'll need the site's web address before setting up Discord, so do this first.

1. On GitHub, create a new repository (for example `nice-quiet-neighbor`). Private is fine.
2. Click **uploading an existing file** and drag in **everything inside this folder**: `public`, `netlify`, `netlify.toml`, and this guide. Keep the folders as they are. Commit.
3. In Netlify, click **Add new site → Import an existing project → GitHub** and pick the repository.
4. Netlify reads `netlify.toml` on its own, so leave the build settings blank and click **Deploy**.
5. When it finishes, copy the site address, e.g. `https://nice-quiet-neighbor.netlify.app`.
   📋 **Your site address** (you'll use it below; no trailing slash)

The game already works at that address. Logging in won't work until Part 4.

> Using a custom domain? Use that address everywhere below instead, and make it the **primary domain** in Netlify.

---

## Part 2: Firebase (stores the leaderboards)

You can reuse your Murder & Motive Firebase project or create a new one. Both work, because this game keeps its data in its own collections (`players`, `lives`, `challenges`, `meta`).

### 2a. Create the database
1. Go to <https://console.firebase.google.com> and open your project (or **Create a project**).
2. Open **Firestore Database**. Firebase moves its menus around, so if you don't see it in the left menu, type **Firestore** into the search bar at the top of the console.
3. Click **Create database**.
   - If it asks for an **edition**, choose **Standard**.
   - **Location:** `us-south1 (Dallas)` or `nam5 (United States)`. Either is fine. You can't change this later.
   - **Rules:** choose **Start in production mode**. That locks the database to everyone except your Netlify functions, which is what you want.
4. Click **Create**. You don't need to add any collections; the game creates them.

The free **Spark** plan is enough. You don't need to upgrade.

### 2b. Get a service account key (lets Netlify write to the database)
1. Click the **gear icon ⚙️** next to *Project Overview* → **Project settings**.
2. Open the **Service accounts** tab.
3. Click **Generate new private key** → **Generate key**. A `.json` file downloads.
4. Open that file in a text editor. You need three values from it:
   - 📋 `FIREBASE_PROJECT_ID`: the value of `"project_id"`
   - 📋 `FIREBASE_CLIENT_EMAIL`: the value of `"client_email"`
   - 📋 `FIREBASE_PRIVATE_KEY`: the value of `"private_key"`. Copy everything **between the quotes**, starting at `-----BEGIN PRIVATE KEY-----` and ending at `-----END PRIVATE KEY-----\n`. It's one long line with `\n` in it. That's correct; paste it exactly as is.

> Keep that `.json` file private. Don't upload it to GitHub. Once the three values are in Netlify, you can delete it.

---

## Part 3: Discord

### 3a. Turn on Developer Mode (so you can copy IDs)
Discord → **User Settings** → **Advanced** → turn on **Developer Mode**.

- Right-click the **true crime server's icon** → **Copy Server ID**.
  📋 `DISCORD_GUILD_ID`
- Right-click **your own name** (in any member list or message) → **Copy User ID**.
  📋 `ADMIN_IDS`. This is what unlocks the admin panel for you. To add more admins later, separate their IDs with commas.

### 3b. Create the channel webhook (where clippings get posted)
1. In the true crime server, pick or create a channel such as `#the-courier`.
2. Click the channel's **gear icon (Edit Channel)** → **Integrations** → **Webhooks** → **New Webhook**.
3. Name it **The Courier** and click **Copy Webhook URL**.
   📋 `DISCORD_WEBHOOK_URL`

*Optional:* to post weekly announcements and results somewhere else (like `#announcements`), make a second webhook there.
📋 `DISCORD_WEEKLY_WEBHOOK_URL`

*Optional:* make a permanent server invite link. Players who log in but aren't in the server will see a **Join the server** button.
📋 `INVITE_URL`

### 3c. Create the Discord application (login + slash commands)
1. Go to <https://discord.com/developers/applications> → **New Application** → name it **Nice Quiet Neighbor** → **Create**.
2. **General Information** page:
   - 📋 `DISCORD_CLIENT_ID`: the **Application ID**
   - 📋 `DISCORD_PUBLIC_KEY`: the **Public Key**
   - Optional: upload an app icon. It shows up on the login screen and next to slash command replies.
3. **OAuth2** page:
   - Under **Client Secret**, click **Reset Secret**, confirm, and copy it right away (Discord only shows it once).
     📋 `DISCORD_CLIENT_SECRET`
   - Under **Redirects**, click **Add Redirect** and enter your site address followed by `/api/auth/callback`, e.g.
     `https://nice-quiet-neighbor.netlify.app/api/auth/callback`
     Then click **Save Changes**.
4. Don't fill in the **Interactions Endpoint URL** yet. That comes in Part 5.

### 3d. Make a session secret
Make up a long random password, at least 40 characters, mixing letters and numbers. A password manager's generator works well. This signs players' login cookies, so nobody can fake being someone else.
📋 `SESSION_SECRET`

---

## Part 4: Paste everything into Netlify

Netlify → your site → **Site configuration** → **Environment variables** → **Add a variable** (choose **Add a single variable** each time).

| Key | Value |
|---|---|
| `DISCORD_CLIENT_ID` | Application ID |
| `DISCORD_CLIENT_SECRET` | Client Secret |
| `DISCORD_PUBLIC_KEY` | Public Key |
| `DISCORD_GUILD_ID` | True crime server ID |
| `DISCORD_WEBHOOK_URL` | Clippings channel webhook |
| `ADMIN_IDS` | Your Discord user ID |
| `SESSION_SECRET` | Your long random password |
| `FIREBASE_PROJECT_ID` | From the .json file |
| `FIREBASE_CLIENT_EMAIL` | From the .json file |
| `FIREBASE_PRIVATE_KEY` | From the .json file (the whole key, with the `\n`s) |
| `DISCORD_WEEKLY_WEBHOOK_URL` | *Optional* |
| `INVITE_URL` | *Optional* |

Then go to **Deploys** → **Trigger deploy** → **Deploy site**. Netlify only picks up new variables on a fresh deploy.

**Check it:** open your site and click **Log in with Discord**. Discord asks you to authorize, then sends you back to the game showing your name, an **Admin** button, and a **Leaderboard** card. If you see that, Parts 1–4 are working.

---

## Part 5: Add the slash commands

1. Back in the Discord Developer Portal, on **General Information**, set **Interactions Endpoint URL** to your site address followed by `/api/interactions`, e.g.
   `https://nice-quiet-neighbor.netlify.app/api/interactions`
   Click **Save Changes**. Discord immediately sends a test request to that address, and it only saves if the game answers correctly. If it refuses, see *Troubleshooting* below.
2. Open the **Installation** page:
   - Under **Installation Contexts**, make sure **Guild Install** is checked.
   - Under **Default Install Settings → Guild Install**, add the scope **`applications.commands`**. You don't need the `bot` scope, because this app never has to be online.
   - **Save Changes**, then copy the **Install Link** at the top of the page.
3. Open the install link, choose the **true crime server**, and click **Authorize**.
4. In the game, open **Admin** → **Register /neighbor commands**. You should see "Registered /neighbor in your server."
5. In Discord, type `/neighbor` and try `play`, `top`, `me`, and `week`.

While you're in the admin panel, click **Send a test message** too. A "✅ connected" message should appear in your clippings channel.

---

## Running a weekly challenge

Everything happens in the game's **Admin** panel. Only you, or anyone else in `ADMIN_IDS`, can see it.

1. **Pick mutators** (up to four). The title and description fill themselves in, and you can type your own instead.
2. **Seed:** leave it blank or roll 🎲 for a random life, or type a number to reuse one.
3. **Attempts:** *Unlimited* (best score counts) or *One attempt only*.
4. **Try it first** plays the challenge on your device without posting anything, so you can check the week isn't brutal.
5. **Publish challenge.** If *Announce it in Discord* is ticked, an announcement goes to the channel (with an optional @here ping).
6. During the week, **Running now** shows the live top 10 and how many tries each player took.
7. At the end of the week, click **Post top 3 to Discord**, then either publish next week's challenge (this replaces the old one automatically) or click **End challenge**.

**Tuning advice from 200 simulated weekly lives:** one or two mutators is the sweet spot. Stacking three or four of the hard ones (Nosy Neighbors, Sharp Detectives, Born Late, Short Fuse) makes careful players get caught about 70% of the time instead of about 20%. Easier mutators like Model Citizen or Old Money balance out a hard one.

### The mutators

| Mutator | What it does |
|---|---|
| Nosy Neighbors | Everyone at home notices things 50% faster |
| Born Late | You turn 18 in 1975, so DNA arrives in your thirties |
| Small Town | No work trips; every case is local |
| Old Money | Start with a $15,000 inheritance, but the need builds 20% faster |
| One Car Only | No second car and no cabin |
| Clean Hands | No impulsive nights unless the need forces you out |
| Hard Times | 30% lower pay, layoffs twice as often |
| Sharp Detectives | Investigations 30% faster |
| Short Fuse | The need builds 40% faster, but nights out ease it more |
| Model Citizen | Standing grows twice as fast; everyone trusts you more at the start |

---

## How it works (in case something breaks)

- **Guests** can play everything. Their lives save only on their own device under *On this device*.
- **Logged-in players** who are members of the true crime server get their life posted automatically when it ends: a newspaper clipping image goes to the webhook channel, and the score goes to the all-time board (plus the weekly board if it was this week's challenge).
- **Finished a life before logging in?** It's remembered. After logging in, a **Post your last life?** card appears on the title screen.
- **Logged in but not in the server?** They can play, but they see a *Join the server* button instead of posting.
- **Scores are checked on the server:** the total is recalculated from its parts, impossible lives are rejected, the same life can't be posted twice, and a weekly entry must match the current seed and mutators exactly.
- **The leaderboard ranks each player's best life,** so one person can't fill the top 10.
- **The slash commands** run as a Netlify function, so there's no bot to keep online and no bot token to manage.

---

## Troubleshooting

**Login sends me back with "Login didn't work."**
The redirect in the Discord portal must match exactly: `https://YOUR-SITE/api/auth/callback`, with no trailing slash, `https`, and the same domain as Netlify's primary domain. Also check `DISCORD_CLIENT_SECRET`. If you clicked *Reset Secret* again later, the old one stopped working.

**Discord won't save the Interactions Endpoint URL.**
`DISCORD_PUBLIC_KEY` is missing or wrong, or you didn't redeploy after adding it. Fix it, trigger a deploy, wait for it to finish, and try saving again.

**"Leaderboard unavailable right now" / scores won't save.**
Usually the Firebase key. In Netlify, open your site's **Logs** section → **Functions** → **board** to see the exact message.
- "Firebase login failed" means one of the three `FIREBASE_` values is wrong. The private key must include the BEGIN and END lines and the `\n`s.
- A "PERMISSION_DENIED" or "database does not exist" error means the Firestore database wasn't created (Part 2a) or `FIREBASE_PROJECT_ID` points at a different project.

**"Discord refused the commands" when registering.**
The app hasn't been added to the server yet. Do Part 5, steps 2–3 (install link) first, then click Register again.

**Clippings don't appear.**
Click **Send a test message** in Admin. If that fails too, the webhook URL is wrong or the webhook was deleted. Make a new one and update `DISCORD_WEBHOOK_URL` (then redeploy).

**I changed an environment variable and nothing happened.**
Netlify only reads variables when it deploys. Go to **Deploys → Trigger deploy**.

**Netlify says the environment variables are too large.**
Netlify functions share a 4 KB limit on variables. This setup uses about 2.5 KB, so it should fit. If you've added other variables to this site, remove the ones this game doesn't use.


## Badges (achievements)

There are 52 badges. They're saved per Discord account in your existing Firebase database (`badges`, `stats/badges` and `meta/winners`), so no new setup is needed.

- Rare and legendary unlocks post to the same channel as the newspaper clippings.
- Weekly Winner, Podium and Dynasty are awarded when a weekly challenge ends: when you publish the next week's challenge, or press End in the admin panel.
- After uploading, press **Register commands** in the admin panel once, so `/neighbor badges` appears in Discord.
