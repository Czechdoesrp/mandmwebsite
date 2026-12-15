// Shared by both games and cloud saves. Tiny Firestore client using the REST API and a service account.
// No npm packages needed, which keeps cold starts fast enough for Discord's 3-second slash-command limit.
import crypto from 'node:crypto';
import { env } from './util.mjs';

let cached = { token: null, exp: 0 };

async function accessToken() {
  if (cached.token && cached.exp > Date.now() + 60_000) return cached.token;
  const email = env('FIREBASE_CLIENT_EMAIL');
  const key = env('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n');
  const now = Math.floor(Date.now() / 1000);
  const enc = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${enc({ alg: 'RS256', typ: 'JWT' })}.${enc({
    iss: email, scope: 'https://www.googleapis.com/auth/datastore',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  })}`;
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error('Firebase login failed: ' + (j.error_description || j.error || r.status));
  cached = { token: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return cached.token;
}

const base = () => `https://firestore.googleapis.com/v1/projects/${env('FIREBASE_PROJECT_ID')}/databases/(default)/documents`;

function toV(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toV) } };
  return { mapValue: { fields: toFields(v) } };
}
const toFields = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => [k, toV(v)]));
function fromV(v) {
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('stringValue' in v) return v.stringValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromV);
  if ('mapValue' in v) return fromFields(v.mapValue.fields || {});
  return null;
}
const fromFields = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, fromV(v)]));

async function call(url, init = {}) {
  const r = await fetch(url, { ...init, headers: { authorization: `Bearer ${await accessToken()}`, 'content-type': 'application/json', ...(init.headers || {}) } });
  if (r.status === 404) return { status: 404, body: null };
  const body = await r.json().catch(() => null);
  if (!r.ok && r.status !== 409) throw new Error(`Firestore ${r.status}: ${body?.error?.message || ''}`);
  return { status: r.status, body };
}

/** Read one document by path like "players/123". Returns null if missing. */
export async function getDoc(path) {
  const { body } = await call(`${base()}/${path}`);
  return body ? fromFields(body.fields) : null;
}
/** Create or fully replace a document. */
export async function setDoc(path, data) {
  await call(`${base()}/${path}`, { method: 'PATCH', body: JSON.stringify({ fields: toFields(data) }) });
}
/** Create only if it does not exist. Returns false if it already existed. */
export async function createDoc(collectionPath, id, data) {
  const { status } = await call(`${base()}/${collectionPath}?documentId=${encodeURIComponent(id)}`, { method: 'POST', body: JSON.stringify({ fields: toFields(data) }) });
  return status !== 409;
}
/** Top N documents of a collection ordered by a numeric field, highest first. parent = '' for top level. */
export async function topDocs(parent, collectionId, field, limit = 10) {
  const url = parent ? `${base()}/${parent}:runQuery` : `${base()}:runQuery`;
  const { body } = await call(url, {
    method: 'POST',
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId }], orderBy: [{ field: { fieldPath: field }, direction: 'DESCENDING' }], limit } }),
  });
  return (body || []).filter(r => r.document).map(r => fromFields(r.document.fields));
}
/** Delete one document by path. Missing documents are fine. */
export async function deleteDoc(path) {
  await call(`${base()}/${path}`, { method: 'DELETE' });
}
/** Every document in a collection, as { id, data }. parent = '' for top level. fields = only read these fields (optional). */
export async function listDocs(parent, collectionId, fields) {
  const out = []; let token = '';
  const mask = (fields || []).map(f => '&mask.fieldPaths=' + encodeURIComponent(f)).join('');
  do {
    const url = `${base()}/${parent ? parent + '/' : ''}${collectionId}?pageSize=300${mask}${token ? '&pageToken=' + encodeURIComponent(token) : ''}`;
    const { body } = await call(url);
    for (const d of (body && body.documents) || []) out.push({ id: d.name.split('/').pop(), data: fromFields(d.fields) });
    token = body && body.nextPageToken;
  } while (token);
  return out;
}
