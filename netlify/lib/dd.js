// Shared helpers for Dead Drop functions.
import crypto from "crypto";

export const COLLECTION = "dd_cases";
let _db;

export async function getDb() {
  if (globalThis.__DD_TEST_DB) return globalThis.__DD_TEST_DB;
  if (_db) return _db;
  const { initializeApp, getApps, cert } = await import("firebase-admin/app");
  const { getFirestore } = await import("firebase-admin/firestore");
  if (!getApps().length) {
    // Works with either setup:
    //  A) FIREBASE_SERVICE_ACCOUNT = the whole downloaded key file (JSON)
    //  B) FIREBASE_PROJECT_ID + FIREBASE_CLIENT_EMAIL + FIREBASE_PRIVATE_KEY
    let cred;
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      cred = { projectId: sa.project_id, clientEmail: sa.client_email, privateKey: sa.private_key };
    } else {
      cred = {
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY,
      };
    }
    cred.privateKey = (cred.privateKey || "").replace(/\\n/g, "\n");
    initializeApp({ credential: cert(cred) });
  }
  _db = getFirestore();
  return _db;
}

export async function getCase(id) {
  if (!id || !/^[a-z0-9-]{3,80}$/.test(id)) return null;
  const snap = await (await getDb()).collection(COLLECTION).doc(id).get();
  return snap.exists ? { ...snap.data(), id: snap.id } : null;
}

export async function listCases() {
  const snap = await (await getDb()).collection(COLLECTION).get();
  const out = [];
  snap.forEach((d) => out.push({ ...d.data(), id: d.id }));
  return out;
}

/* ---------- responses ---------- */
export function json(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...extraHeaders },
    body: JSON.stringify(body),
  };
}

/* ---------- admin session (signed cookie) ---------- */
const COOKIE = "dd_admin";

export function sign(obj) {
  const p = Buffer.from(JSON.stringify(obj)).toString("base64url");
  const s = crypto.createHmac("sha256", process.env.DD_SESSION_SECRET).update(p).digest("base64url");
  return p + "." + s;
}

export function verify(token) {
  try {
    if (!token || !process.env.DD_SESSION_SECRET) return null;
    const [p, s] = token.split(".");
    if (!p || !s) return null;
    const expect = crypto.createHmac("sha256", process.env.DD_SESSION_SECRET).update(p).digest("base64url");
    if (expect.length !== s.length || !crypto.timingSafeEqual(Buffer.from(expect), Buffer.from(s))) return null;
    const o = JSON.parse(Buffer.from(p, "base64url").toString());
    if (!o.exp || o.exp < Date.now()) return null;
    return o;
  } catch (e) {
    return null;
  }
}

export function parseCookies(event) {
  const raw = (event.headers && (event.headers.cookie || event.headers.Cookie)) || "";
  const out = {};
  raw.split(";").forEach((part) => {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}

export function adminIds() {
  return (process.env.DD_ADMIN_DISCORD_IDS || "").split(",").map((s) => s.trim()).filter(Boolean);
}

// The site-wide Discord login (bta_session cookie, signed with SESSION_SECRET). Players use it to earn badges,
// and admins (ADMIN_IDS or DD_ADMIN_DISCORD_IDS) get into the Dead Drop admin through /admin with it.
export function siteUser(event) {
  try {
    const secret = process.env.SESSION_SECRET;
    const tok = parseCookies(event).bta_session;
    if (!secret || !tok) return null;
    const [p, s] = tok.split(".");
    if (!p || !s) return null;
    const expect = crypto.createHmac("sha256", secret).update(p).digest("base64url");
    if (expect.length !== s.length || !crypto.timingSafeEqual(Buffer.from(expect), Buffer.from(s))) return null;
    const o = JSON.parse(Buffer.from(p, "base64url").toString());
    return o.exp > Date.now() && o.id ? o : null;
  } catch (e) {
    return null;
  }
}
const siteAdminIds = () => (process.env.ADMIN_IDS || "").split(",").map((s) => s.trim()).filter(Boolean);

export function getAdmin(event) {
  const o = verify(parseCookies(event)[COOKIE]);
  if (o && adminIds().includes(String(o.id))) return o;
  const u = siteUser(event);
  if (u && (siteAdminIds().includes(String(u.id)) || adminIds().includes(String(u.id)))) return { id: u.id, name: u.name };
  return null;
}

/* ---------- badges ---------- */
// dd_badges/{caseId}: { name, desc, image (data URL), updatedAt }   set in /admin -> Dead Drop
// dd_players/{discordId}: { uid, name, avatar, solves: { caseId: { at, score, rank } } }
export const BADGES = "dd_badges";
export const PLAYERS = "dd_players";

export async function recordSolve(user, caseId, result = {}) {
  const ref = (await getDb()).collection(PLAYERS).doc(String(user.id));
  const snap = await ref.get();
  const p = snap.exists ? snap.data() : { uid: String(user.id), solves: {} };
  const solves = { ...(p.solves || {}) };
  const first = !solves[caseId];
  const score = Math.max(0, Math.min(100, Math.round(Number(result.score) || 0)));
  if (first) solves[caseId] = { at: Date.now(), score, rank: String(result.rank || "").slice(0, 40) };
  await ref.set({ ...p, uid: String(user.id), name: user.name || p.name || "", avatar: user.avatar || p.avatar || "", solves, n: Object.keys(solves).length });
  return first;
}

export function sessionCookie(user) {
  const tok = sign({ id: user.id, name: user.name, exp: Date.now() + 7 * 864e5 });
  return `${COOKIE}=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${7 * 86400}`;
}
export const clearCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

export function siteUrl(event) {
  if (process.env.DD_SITE_URL) return process.env.DD_SITE_URL.replace(/\/$/, "");
  if (process.env.URL) return process.env.URL.replace(/\/$/, "");
  const h = event.headers || {};
  return `https://${h.host}`;
}

/* ---------- case logic ---------- */
export const norm = (s) => String(s == null ? "" : s).toUpperCase().replace(/[^A-Z0-9]/g, "");

export function dropOpen(d, preview) {
  return !!preview || (d.release && Date.parse(d.release) <= Date.now());
}

// Closed in the admin: the case stays listed, but nobody can play it. Admin previews still open it.
export const isClosed = (c, preview) => !!c.closed && !preview;

// What players are allowed to see: no answers, no solution, nothing from locked drops, no evidence once the case is closed.
export function publicCase(c, { preview = false } = {}) {
  const closed = isClosed(c, preview);
  return {
    id: c.id,
    remote: true,
    draft: c.status !== "published",
    ...(closed ? { closed: true } : {}),
    number: c.number || "",
    title: c.title || "Untitled",
    tagline: c.tagline || "",
    location: c.location || "",
    intro: c.intro || "",
    art: c.art || "folder",
    set: c.set || "", // which building the 3D version uses ("" = chosen from the case)
    play3d: c.play3d !== false,
    ...(c.look3d ? { look3d: c.look3d } : {}), // sky, weather and ground for the 3D version
    suspects: closed ? [] : (c.suspects || []).map(({ id, name, role, init, bio }) => ({ id, name, role, init, bio })),
    drops: (c.drops || []).map((d) => {
      const open = !closed && dropOpen(d, preview);
      const base = { n: d.n, title: d.title, release: d.release, final: !!d.final, open, remote: true };
      if (!open) return base;
      base.blurb = d.blurb || "";
      if (d.room) base.room = d.room; // 3D room type, set in the admin
      if (d.room3d) { const { about, ...place } = d.room3d; base.room3d = place; } // the 3D place the case writer built (its design note stays private)
      base.docs = (d.docs || []).map(({ id, title, sub, type, style, html, prop }) => ({ id, title, sub, type, style, html, ...(prop ? { prop } : {}) }));
      if (d.final) {
        const a = d.accusation || {};
        base.accusation = { motives: a.motives || [], weapons: a.weapons || [], hints: a.hints || [] };
      } else {
        const o = d.objective || {};
        base.objective = { prompt: o.prompt, placeholder: o.placeholder || "Your answer", numeric: !!o.numeric, hints: o.hints || [] };
      }
      return base;
    }),
  };
}

export function validateCase(c) {
  const errs = [];
  if (!c.title) errs.push("Case needs a title.");
  const sus = c.suspects || [];
  if (sus.length < 2) errs.push("Add at least 2 suspects.");
  const ids = sus.map((s) => s.id);
  if (new Set(ids).size !== ids.length) errs.push("Suspect IDs must be unique.");
  sus.forEach((s, i) => { if (!s.id || !s.name) errs.push(`Suspect ${i + 1} needs an ID and a name.`); });
  const drops = c.drops || [];
  if (!drops.length) errs.push("Add at least one drop.");
  let last = 0;
  drops.forEach((d, i) => {
    const label = `Drop ${i + 1}`;
    if (d.n !== i + 1) errs.push(`${label} is numbered ${d.n}; drops must be numbered in order.`);
    const t = Date.parse(d.release);
    if (!t) errs.push(`${label} needs a release date.`);
    else if (t < last) errs.push(`${label} releases before the drop ahead of it.`);
    else last = t;
    if (!(d.docs || []).length) errs.push(`${label} has no documents.`);
    (d.docs || []).forEach((doc, j) => { if (!doc.html || !doc.title) errs.push(`${label}, document ${j + 1} needs a title and content.`); });
    const isLast = i === drops.length - 1;
    if (isLast && !d.final) errs.push("The last drop must be the final accusation drop.");
    if (!isLast && d.final) errs.push(`${label} is marked final but isn't the last drop.`);
    if (d.final) {
      const a = d.accusation || {};
      if (!ids.includes(a.killer)) errs.push("The killer must be one of the suspects.");
      if (!(a.motives || []).some((m) => m.id === a.motive)) errs.push("Pick the correct motive from the motive list.");
      if (!(a.weapons || []).some((w) => w.id === a.weapon)) errs.push("Pick the correct weapon from the weapon list.");
      if (!a.solution) errs.push("The final drop needs a solution write-up.");
    } else {
      const o = d.objective || {};
      if (!o.prompt) errs.push(`${label} objective needs a question.`);
      if (!(o.answers || []).filter((x) => norm(x)).length) errs.push(`${label} objective needs at least one accepted answer.`);
    }
  });
  return errs;
}

export async function readBody(event) {
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || "", "base64").toString() : event.body || "{}";
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}
