// POST /api/score — save a finished life to the leaderboards and post its newspaper clipping to Discord.
import { json, readSession, siteUrl } from '../lib/neighbor/util.mjs';
import { postWebhook, COLORS } from '../lib/neighbor/discord.mjs';
import { checkLife, currentChallenge, sameChallenge, recordLife, ENDINGS } from '../lib/neighbor/game.mjs';
import { award } from '../lib/neighbor/badges.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user) return json({ error: 'Log in with Discord to post your life.' }, 401);
  if (!user.member) return json({ error: 'Join the Discord server to compete.' }, 403);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
  const life = body.life || {};
  const problem = checkLife(life, life.challenge && life.challenge.mutators);
  if (problem) return json({ error: problem }, 400);

  let challenge = null, weekNote = '';
  if (life.challenge) {
    const cur = await currentChallenge();
    if (sameChallenge(cur, life.challenge)) challenge = cur;
    else weekNote = 'That weekly challenge has ended, so this life counts for the all-time board only.';
  }

  const res = await recordLife(user, life, challenge);
  if (res.duplicate) return json({ ok: true, duplicate: true, message: 'This life is already on the board.' });

  // Newspaper clipping → Discord channel
  let posted = false, postError = null;
  try {
    let file = null;
    const m = /^data:image\/(jpeg|png);base64,(.+)$/.exec(body.clipping || '');
    if (m) {
      const buffer = Buffer.from(m[2], 'base64');
      if (buffer.length < 7.5e6) file = { name: `clipping.${m[1] === 'png' ? 'png' : 'jpg'}`, type: `image/${m[1]}`, buffer };
    }
    const lines = [
      `**${life.score.toLocaleString('en-US')}** points · ${ENDINGS[life.ending]} in ${life.year} at age ${life.age} · count ${life.count}`,
      challenge ? `🗓️ Weekly challenge: **${challenge.title}**${res.weekly?.blocked ? ' (already played, not counted)' : res.weekly?.newBest ? ' · new personal best this week' : ''}` : null,
      res.newBest ? '⭐ New all-time personal best' : null,
    ].filter(Boolean);
    await postWebhook({
      embeds: [{
        author: { name: user.name, icon_url: user.avatar },
        title: String(life.headline || 'A life, finished').slice(0, 250),
        description: lines.join('\n'),
        color: life.ending === 'prison' ? COLORS.brick : COLORS.teal,
        image: file ? { url: `attachment://${file.name}` } : undefined,
        url: siteUrl() + '/',
        footer: { text: 'Nice Quiet Neighbor · /neighbor play' },
      }],
    }, file);
    posted = true;
  } catch (e) { console.error(e); postError = 'Saved, but the Discord post failed.'; }

  // lifetime badges (Ten Lives, Completionist, Grand Slam)
  let badges = [];
  try { badges = (await award(user, [], { from: 'server' })).server; } catch (e) { console.error(e); }
  return json({ ok: true, posted, postError, newBest: res.newBest, weekly: res.weekly, weekNote, badges });
};

export const config = { path: '/neighbor/api/score' };
