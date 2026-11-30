// POST /family/api/score — save a finished family to the leaderboards and post its newspaper clipping to Discord.
import { json, readSession, siteUrl } from '../lib/family/util.mjs';
import { postWebhook, COLORS } from '../lib/family/discord.mjs';
import { checkRun, currentChallenge, sameChallenge, recordRun, ENDINGS } from '../lib/family/game.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user) return json({ error: 'Log in with Discord to post your family.' }, 401);
  if (!user.member) return json({ error: 'Join the Discord server to compete.' }, 403);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
  const run = body.run || {};
  const problem = checkRun(run, run.challenge && run.challenge.mutators);
  if (problem) return json({ error: problem }, 400);

  let challenge = null, weekNote = '';
  if (run.challenge) {
    const cur = await currentChallenge();
    if (sameChallenge(cur, run.challenge)) challenge = cur;
    else weekNote = 'That weekly challenge has ended, so this family counts for the all-time board only.';
  }

  const res = await recordRun(user, run, challenge);
  if (res.duplicate) return json({ ok: true, duplicate: true, message: 'This family is already on the board.' });

  let posted = false, postError = null;
  try {
    let file = null;
    const m = /^data:image\/(jpeg|png);base64,(.+)$/.exec(body.clipping || '');
    if (m) {
      const buffer = Buffer.from(m[2], 'base64');
      if (buffer.length < 7.5e6) file = { name: `clipping.${m[1] === 'png' ? 'png' : 'jpg'}`, type: `image/${m[1]}`, buffer };
    }
    const bosses = run.bosses.length;
    const lines = [
      `**${run.score.toLocaleString('en-US')}** points · ${run.fam} · ${run.city}${run.cities > 1 ? ` and ${run.cities - 1} more cit${run.cities > 2 ? 'ies' : 'y'}` : ''}`,
      `${bosses} boss${bosses > 1 ? 'es' : ''} · ${ENDINGS[run.ending]} in ${run.year}`,
      challenge ? `🗓️ Weekly challenge: **${challenge.title}**${res.weekly?.blocked ? ' (already played, not counted)' : res.weekly?.newBest ? ' · new personal best this week' : ''}` : null,
      res.newBest ? '⭐ New all-time personal best' : null,
    ].filter(Boolean);
    await postWebhook({
      embeds: [{
        author: { name: user.name, icon_url: user.avatar },
        title: String(run.headline || 'A family, finished').slice(0, 250),
        description: lines.join('\n'),
        color: ['retired', 'natural', 'empire'].includes(run.ending) ? COLORS.felt : COLORS.cherry,
        image: file ? { url: `attachment://${file.name}` } : undefined,
        url: siteUrl() + '/',
        footer: { text: 'Family Business · /family play' },
      }],
    }, file);
    posted = true;
  } catch (e) { console.error(e); postError = 'Saved, but the Discord post failed.'; }

  return json({ ok: true, posted, postError, newBest: res.newBest, weekly: res.weekly, weekNote });
};

export const config = { path: '/family/api/score' };
