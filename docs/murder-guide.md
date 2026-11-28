> **Note:** this is the original guide from when the game had its own site. For setup, follow `SETUP.md` at the top of this folder instead. Slash commands now come from the one Beyond the Alibi app at `/api/interactions`. The sections on weekly challenges, mutators, scoring and badges still apply, with every `/api/...` address now under `/murder/api/...`.

# Murder & Motive: Discord setup guide

This folder is the whole game plus its Discord features:

- **Career mode** alongside single cases
- **Log in with Discord and be in your server** to play (to relax this, set `REQUIRE_LOGIN` or `REQUIRE_MEMBER` to `false` near the bottom of `public/index.html`)
- **Front pages** posted to a Discord channel when a logged-in player finishes a case or a career
- **Weekly challenges**: a Case of the Week and a Career of the Week (one, the other, or both at once), with mutators, set from an in-game admin panel
- **Two leaderboards** (careers and single cases) plus a board for each weekly challenge
- **`/case` slash commands**: `play`, `top`, `me`, and `week`

```
public/index.html          the game
netlify/functions/         login, scores, leaderboards, admin panel, slash commands
netlify/lib/               shared code (Firebase, Discord, score rules, the case generator)
netlify.toml               tells Netlify where everything is
```

It works the same way as Nice Quiet Neighbor's setup. If you've done that one, most of this will be familiar, and you can reuse its Firebase values.

**What's different from your current Murder & Motive site:**
- You no longer paste a Firebase config into `index.html`. Everything secret lives in Netlify's settings, so future updates are just uploading files.
- The old leaderboard (typed names) is replaced. Old results don't carry over.
- Players' local progress (case archive, rank, saved games) does carry over, as long as you keep the same site address.

There's nothing to install and no command line. Plan on about 45 minutes. Keep a notepad open: every value you'll need is marked with 📋 and has a name like `DISCORD_CLIENT_ID`.

---

## Part 1: Put the game on GitHub and Netlify

You'll need the site's web address before setting up Discord, so do this first.

**Option A: reuse your current Murder & Motive site (recommended).** It keeps the same address and everyone's local progress.
1. Open your Murder & Motive repository on GitHub.
2. Delete the old `index.html` at the top level (open it, click the **⋯** menu or trash icon, commit).
3. Click **Add file → Upload files** and drag in **everything inside this folder**: `public`, `netlify`, `netlify.toml`, and this guide. Keep the folders as they are. Commit.
4. Netlify redeploys on its own. `netlify.toml` tells it the game now lives in `public` and where the functions are, so you don't need to change any build settings.

**Option B: a brand new site.** Create a new repository, upload everything inside this folder, then in Netlify click **Add new site → Import an existing project → GitHub**, pick the repository, leave the build settings blank, and click **Deploy**.

Either way, copy the site address, e.g. `https://murder-and-motive.netlify.app`.
📋 **Your site address** (no trailing slash)

The game already works at that address. Logging in won't work until Part 4.

> Using a custom domain? Use that address everywhere below instead, and make it the **primary domain** in Netlify.

---

## Part 2: Firebase (stores the leaderboards)

**Already set up Nice Quiet Neighbor?** Reuse that Firebase project: copy its three `FIREBASE_` values from Neighbor's Netlify settings and skip to Part 3. The two games keep their data apart (everything for this game starts with `mm_`).

Otherwise, you can reuse the Firebase project from the old Murder & Motive leaderboard, or create a new one.

### 2a. Make sure there's a database
1. Go to <https://console.firebase.google.com> and open your project.
2. In the left menu open **Databases & Storage → Firestore** (or type **Firestore** into **Search for products**).
3. If you already have a database (you do, if this is the old Murder & Motive project), skip to 2b. Otherwise click **Create database**, choose **Standard**, any location, and **Start in production mode**.

The free **Spark** plan is enough.

> The old Murder & Motive rules let browsers write scores directly. The new game never does that; only your Netlify functions write, and they bypass the rules. You can leave the old rules alone, or lock everything down by replacing them with `allow read, write: if false;` inside the `match /databases/{database}/documents { }` block.

### 2b. Get a service account key (lets Netlify write to the database)
1. Click **Settings** (the gear) in the left menu → **General**, then open the **Service accounts** tab.
2. Click **Generate new private key → Generate key**. A `.json` file downloads.
3. Open that file in a text editor. You need three values from it:
   - 📋 `FIREBASE_PROJECT_ID`: the value of `"project_id"`
   - 📋 `FIREBASE_CLIENT_EMAIL`: the value of `"client_email"`
   - 📋 `FIREBASE_PRIVATE_KEY`: the value of `"private_key"`. Copy everything **between the quotes**, from `-----BEGIN PRIVATE KEY-----` to `-----END PRIVATE KEY-----\n`. It's one long line with `\n` in it. Paste it exactly as is.

> Keep that `.json` file private and never upload it to GitHub. Once the values are in Netlify you can delete it.

---

## Part 3: Discord

This needs its **own** Discord application, separate from Nice Quiet Neighbor's, because each app can only send its slash commands to one website.

### 3a. Copy IDs
Turn on **Developer Mode** (Discord → **User Settings → Advanced**).
- Right-click your **server's icon** → **Copy Server ID**. 📋 `DISCORD_GUILD_ID`
- Right-click **your own name** → **Copy User ID**. 📋 `ADMIN_IDS` (this unlocks the admin panel; separate several with commas)

### 3b. Create the channel webhook (where front pages get posted)
1. Pick or create a channel such as `#front-page`.
2. Channel **gear icon (Edit Channel) → Integrations → Webhooks → New Webhook**. Name it **The Night Desk**, then **Copy Webhook URL**.
   📋 `DISCORD_WEBHOOK_URL`

*Optional:* a second webhook in another channel (like `#announcements`) for weekly announcements and results. 📋 `DISCORD_WEEKLY_WEBHOOK_URL`
A permanent invite link, shown to players who log in but aren't in the server yet. Set it, since only server members can play. 📋 `INVITE_URL`

### 3c. Create the Discord application (login + slash commands)
1. Go to <https://discord.com/developers/applications> → **New Application** → name it **Murder & Motive** → **Create**.
2. **General Information** page:
   - 📋 `DISCORD_CLIENT_ID`: the **Application ID**
   - 📋 `DISCORD_PUBLIC_KEY`: the **Public Key**
   - Optional: upload an app icon (the logo works well).
3. **OAuth2** page:
   - **Client Secret → Reset Secret**, confirm, and copy it right away (Discord only shows it once). 📋 `DISCORD_CLIENT_SECRET`
   - **Redirects → Add Redirect**: your site address followed by `/api/auth/callback`, e.g. `https://murder-and-motive.netlify.app/api/auth/callback`. **Save Changes**.
4. Leave the **Interactions Endpoint URL** empty for now. That's Part 5.

### 3d. Make a session secret
A long random password, at least 40 characters, letters and numbers. A password manager's generator works well. Don't reuse Neighbor's. 📋 `SESSION_SECRET`

---

## Part 4: Paste everything into Netlify

Netlify → your site → **Site configuration → Environment variables → Add a variable** (choose **Add a single variable** each time).

| Key | Value |
|---|---|
| `DISCORD_CLIENT_ID` | Application ID |
| `DISCORD_CLIENT_SECRET` | Client Secret |
| `DISCORD_PUBLIC_KEY` | Public Key |
| `DISCORD_GUILD_ID` | Your server's ID |
| `DISCORD_WEBHOOK_URL` | Front page channel webhook |
| `ADMIN_IDS` | Your Discord user ID |
| `SESSION_SECRET` | Your long random password |
| `FIREBASE_PROJECT_ID` | From the .json file |
| `FIREBASE_CLIENT_EMAIL` | From the .json file |
| `FIREBASE_PRIVATE_KEY` | From the .json file (the whole key, with the `\n`s) |
| `DISCORD_WEEKLY_WEBHOOK_URL` | *Optional* |
| `INVITE_URL` | Your permanent invite link (strongly recommended) |

Then **Deploys → Trigger deploy → Deploy site**. Netlify only picks up new variables on a fresh deploy.

**Check it:** open your site and click **Log in with Discord** at the top of the title screen. After you authorize, you should see your name, an **Admin** button, and a **Leaderboard** section. If you do, Parts 1–4 are working.

---

## Part 5: Add the slash commands

1. Discord Developer Portal → **General Information** → set **Interactions Endpoint URL** to your site address followed by `/api/interactions`, e.g. `https://murder-and-motive.netlify.app/api/interactions`. **Save Changes**. Discord sends a test request and only saves if the game answers correctly.
2. **Installation** page: under **Installation Contexts** make sure **Guild Install** is checked; under **Default Install Settings → Guild Install** add the scope **`applications.commands`** (no `bot` scope needed). **Save Changes**, then copy the **Install Link**.
3. Open the install link, choose your server, and click **Authorize**.
4. In the game: **Admin → Register /case commands**. You should see "Registered /case in your server."
5. In Discord, try `/case play`, `/case top`, `/case me`, and `/case week`.

While you're in the admin panel, click **Send a test message** too. A "✅ connected" message should appear in your front page channel.

---

## Running a weekly challenge

Everything happens in the game's **Admin** panel (only people in `ADMIN_IDS` see it).

A Case of the Week and a Career of the Week run side by side. Each has its own card on the title screen, its own leaderboard, and its own controls under **Running now**.

1. Choose **Case of the week** or **Career of the week**.
2. **Pick mutators** (up to four). For a career, case mutators apply to every case in it.
3. **Case of the week:** type a case code or **Roll a random code**.
   **Career of the week:** leave the seed blank for a random career, or type a number to reuse one, and pick the starting year.
4. Pick the **difficulty** and **attempts** (*Unlimited*, best counts, or *One attempt only*). Everyone plays at the difficulty you set.
5. **Show spoilers** tells you who the killer is and when they strike (for a career: the first four killers in order). **Try it first** plays it on your device without posting anything.
6. **Publish.** This replaces only the challenge of the same kind, so publishing a career week leaves the case week running. With *Announce it in Discord* ticked, an announcement goes to the weekly channel (optional @here ping).
7. At the end of the week, click **Post top 3 to Discord** under that challenge. For a case week, the post reveals the killer behind a spoiler tag. Then publish next week's, or click **End this week** to close just that one.

During a case week, front pages posted to Discord leave out the killer's name so nobody gets spoiled. During a career week, they leave out the killers' names too.

### The mutators

| Mutator | Applies to | What it does |
|---|---|---|
| Night Shift | Cases | One less hour every day |
| Lab Backlog | Cases | Scene and autopsy results come back the next morning |
| Shaky Witnesses | Cases | Witnesses are right half the time instead of three in four |
| Press Leak | Cases | The held-back detail leaked, so crank letters quote it correctly too |
| Rookie | Cases | No rank perks |
| Quiet City | Cases | Panic rises half as fast (an easy one, to balance a hard one) |
| Short Fuse | Cases | The killer strikes a day sooner each time |
| Old Guard | Careers | You make detective at 40, so the career is shorter |
| Hostile Brass | Careers | Standing starts at 30, and promotion boards want 55 |
| Golden Child | Careers | Standing starts at 70, and promotions need a quarter fewer points |
| Rocky Marriage | Careers | You start married, and it's already in trouble |
| Lone Wolf | Careers | No partner for your first ten years |

One or two mutators is plenty. Night Shift, Lab Backlog, and Short Fuse together on Nightmare is brutal.

---

## How scoring and checking work

- **Single cases** score points for catching the killer (more for fewer deaths, victims saved, and catching them in the act, times 1.5 on Hard and 2 on Nightmare), minus 15 per day. A wrong arrest or a lost case scores zero.
- **Careers** use the final career score: case points, years served, final rank, and home life.
- **Each player's best counts** on each board, so one person can't fill the top 10.
- **The server rebuilds every case from its code** with the same generator the game uses. It checks that the person arrested was really the killer, that the day and death count match the killer's real schedule, and that the score adds up. For careers it also checks that every case belongs to that career. A career's life events can't be fully replayed on the server, so its points are only checked against a ceiling.
- **Login and server membership are required.** Anyone who isn't logged in sees a "Detectives only" screen with the Discord login button. Anyone logged in but not in your server sees a "Join the server to play" screen with your invite link. After joining, they press "I've joined" and Discord confirms it. Admins always get in. **Finished before logging in?** The game remembers the last result and offers to post it after login.

## Updating later

When I give you a new version, you usually only replace `public/index.html` in GitHub (**Add file → Upload files**, into the `public` folder) and commit. Nothing to paste into it anymore. I'll tell you if a function file changed too.

---

## Troubleshooting

**Login sends me back with "Login didn't work."**
The redirect in the Discord portal must match exactly: `https://YOUR-SITE/api/auth/callback`, no trailing slash, same domain as Netlify's primary domain. Also check `DISCORD_CLIENT_SECRET`; if you clicked *Reset Secret* again, the old one stopped working.

**Discord won't save the Interactions Endpoint URL.**
`DISCORD_PUBLIC_KEY` is missing or wrong, or you didn't redeploy after adding it. Fix it, trigger a deploy, wait for it to finish, and save again.

**"Leaderboard unavailable right now" / scores won't save.**
Usually the Firebase key. In Netlify open **Logs → Functions → board** to see the exact message.
- "Firebase login failed": one of the three `FIREBASE_` values is wrong. The private key must include the BEGIN and END lines and the `\n`s.
- "PERMISSION_DENIED" or "database does not exist": the Firestore database wasn't created, or `FIREBASE_PROJECT_ID` points at a different project.

**"Discord refused the commands" when registering.**
The app hasn't been added to the server yet. Do Part 5, steps 2–3, then click Register again.

**Front pages don't appear.**
Click **Send a test message** in Admin. If that fails too, the webhook URL is wrong or was deleted; make a new one, update `DISCORD_WEBHOOK_URL`, and redeploy.

**The game shows the old version.**
Hard refresh (Ctrl+Shift+R, or Cmd+Shift+R on Mac). If it still says nothing about careers, the old `index.html` is probably still at the top of the repository; delete it so only `public/index.html` remains.

**I changed an environment variable and nothing happened.**
Netlify only reads variables when it deploys: **Deploys → Trigger deploy**.


## Custom Case of the Week
In the admin panel, a case week can also have a **Killer's nickname** (replaces the generated one everywhere) and its own **Suspect names**. Press **Choose suspect names** to list all twelve suspects by job and age, then type a name for any you want to rename (blank keeps the generated name), or paste a list of up to twelve names and press **Fill in order** or **Fill in random order**. Only names change; jobs, alibis and clues stay the same, so the case plays exactly as generated. **Show spoilers** marks which slot is the killer. Two suspects can't share a name. The **Description** shows at the top of the case and in the Discord announcement. (Weeks published before this change may carry the older single **Custom suspect name**; the game still honours it.)

## Achievements
- 50 badges in four tiers (Common, Uncommon, Rare, Legendary). Players see them under **Achievements** on the title screen.
- Badges are saved to each player's Discord account. The server awards the ones it can check from verified results and weekly standings; story badges come from the game.
- **Rare and Legendary unlocks post to Discord.** They go to the same channel as front pages, or set `BADGE_WEBHOOK_URL` to a different channel's webhook.
- **Weekly Winner, Podium and Dynasty** are awarded when a week closes: when you press End in the admin panel, or publish the next week.
- After uploading, press **Register /case commands** in the admin panel once, so `/case badges` appears in Discord.

## Resetting high scores
In the admin panel, **Leaderboards** shows the all-time top 10 for single cases and careers. Each row, and each row on the weekly boards, has a **Remove** button that takes one player off that board.
**Reset high scores** clears whole boards: tick all-time single cases, all-time careers, this week's case and/or this week's career, type RESET, and press the button. Players keep their badges, play counts and results history, and anyone who plays again goes straight back on the board.
