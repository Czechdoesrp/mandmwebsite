// POST /api/score — save a finished case or career to the leaderboards and post its front page to Discord.
import { json, readSession, siteUrl } from '../lib/murder/util.mjs';
import { postWebhook, COLORS } from '../lib/murder/discord.mjs';
import { badgesFromResult, claimable, award } from '../lib/murder/badges.mjs';
import { checkCase, checkCareer, currentChallenge, sameChallenge, recordResult, DIFFN, RANKN, ENDN, HOWN, fmt } from '../lib/murder/game.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405);
  const user = readSession(req);
  if (!user) return json({ error: 'Log in with Discord to post your result.' }, 401);
  if (!user.member) return json({ error: 'Join the Discord server to compete.' }, 403);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request.' }, 400); }
  const kind = body.kind === 'career' ? 'career' : body.kind === 'case' ? 'case' : null;
  const e = body.entry || {};
  if (!kind) return json({ error: 'Bad request.' }, 400);

  let row, title, lines, color, verdict = null;
  if (kind === 'case') {
    const r = checkCase(e);
    if (r.error) return json({ error: r.error }, 400);
    verdict = r.v || null;
    const m = r.C.mo.moniker;
    row = { score: e.score, how: e.how, day: e.day, dead: e.dead, saved: e.saved, diff: e.diff, code: e.code, moniker: m,
      detail: `${m}, ${HOWN[e.how].toLowerCase()} on day ${e.day}` };
    title = `${HOWN[e.how]}: ${m}`;
    lines = [`**${fmt(e.score)}** points · ${DIFFN[e.diff]} · day ${e.day} · ${e.dead} dead${e.saved ? `, ${e.saved} saved` : ''}`];
    color = e.how === 'win' || e.how === 'act' ? COLORS.green : COLORS.blood;
  } else {
    const err = checkCareer(e);
    if (err) return json({ error: err }, 400);
    const closed = e.cases.filter(c => c.how === 'win' || c.how === 'act' || c.late).length;
    row = { score: e.total, kind: e.kind, rank: e.rank, year: e.year, start: e.start, detective: e.name, closed, worked: e.cases.length, diff: e.diff,
      detail: `${RANKN[e.rank]} ${e.name}, ${ENDN[e.kind].toLowerCase()} ${e.year}` };
    title = String(e.headline || 'A career, finished').slice(0, 250);
    lines = [`**${fmt(e.total)}** points · ${RANKN[e.rank]} ${e.name} · ${e.start} to ${e.year} · ${closed} of ${e.cases.length} serial cases closed · ${DIFFN[e.diff]}`];
    color = e.kind === 'fired' || e.kind === 'killed' || e.kind === 'died' ? COLORS.blood : COLORS.gold;
  }

  let challenge = null, weekNote = '';
  if (e.challenge) {
    const cur = await currentChallenge(kind);
    if (sameChallenge(cur, kind, e)) challenge = cur;
    else weekNote = 'That weekly challenge has ended, so this counts for the all-time board only.';
  }

  const res = await recordResult(user, kind, e, row, challenge);
  if (res.duplicate) return json({ ok: true, duplicate: true });

  // Achievements: the ones this verified result proves, plus story badges the game reports
  let badges = [];
  try { const b = badgesFromResult(kind, kind === 'case' ? { ...e, v: verdict } : e, !!challenge); badges = await award(user, [...b.ids, ...claimable(body.claims)], { collars: b.collars }); }
  catch (err) { console.error('badges', err); }

  // Front page → Discord channel
  let posted = false, postError = null;
  try {
    let file = null;
    const m = /^data:image\/(jpeg|png);base64,(.+)$/.exec(body.clipping || '');
    if (m) {
      const buffer = Buffer.from(m[2], 'base64');
      if (buffer.length < 7.5e6) file = { name: `front-page.${m[1] === 'png' ? 'png' : 'jpg'}`, type: `image/${m[1]}`, buffer };
    }
    if (challenge) lines.push(`🗓️ ${challenge.type === 'career' ? 'Career' : 'Case'} of the week: **${challenge.title}**${res.weekly?.blocked ? ' (already played, not counted)' : res.weekly?.newBest ? ' · new personal best this week' : ''}`);
    if (res.newBest) lines.push(`⭐ New personal best ${kind === 'career' ? 'career' : 'case'}`);
    await postWebhook({
      embeds: [{
        author: { name: user.name, icon_url: user.avatar }, title, description: lines.join('\n'), color,
        image: file ? { url: `attachment://${file.name}` } : undefined, url: siteUrl() + '/',
        footer: { text: 'Murder & Motive · /case play' },
      }],
    }, file);
    posted = true;
  } catch (err) { console.error(err); postError = 'Saved, but the Discord post failed.'; }

  return json({ ok: true, posted, postError, newBest: res.newBest, weekly: res.weekly, weekNote, badges });
};

export const config = { path: '/murder/api/score' };
