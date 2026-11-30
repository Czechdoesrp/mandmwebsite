/* Beyond the Alibi cloud saves.
 *
 * Each game keeps its progress in browser storage (keys like nqn_save or mm_career). This script
 * copies those keys to the player's Discord account and back, so progress follows them to any device.
 *
 *   <script src="/cloud-save.js" data-game="neighbor"></script>
 *   <script type="text/x-bta-game"> ...the game... </script>
 *
 * Before the game starts it fetches the cloud save, puts it into browser storage, then starts the game,
 * so the game never needs to know the cloud exists. While playing, changes are uploaded every 30 seconds
 * at most and whenever the tab is hidden or closed.
 *
 * Conflicts (two devices changed the same save) keep the newest one; the other is kept on that device
 * under bta_backup_<game>. If a tab was left open while another device saved, a banner asks which to keep.
 * Players coming from the old netlify.app addresses arrive with #bta-import=..., which is merged in first.
 */
(function () {
  'use strict';
  var script = document.currentScript;
  var GAME = script && script.getAttribute('data-game');
  var RULES = { neighbor: /^nqn_/, murder: /^(mm_|nta)/, family: /^fb_/ };   // must match netlify/functions/save.mjs
  var MATCH = RULES[GAME];
  var SKIP = /(_last|_preview)$/;                             // per-device scratch data, never synced
  var META = 'bta_sync_' + GAME, BACKUP = 'bta_backup_' + GAME;
  var API = '/api/save';
  var PUSH_DELAY = 30000, LOAD_TIMEOUT = 6000, MAX_BYTES = 900000;

  var LS = null;
  try { LS = window.localStorage; LS.getItem('x'); } catch (e) { LS = null; }
  var P = window.Storage && Storage.prototype;
  var rawSet = P && P.setItem, rawRemove = P && P.removeItem, rawClear = P && P.clear;

  var uid = null, started = false, applying = false, leaving = false, tooBig = false, stopped = false;
  var timer = null, inflight = false, again = false, changes = 0, hiddenAt = 0, banner = null;

  /* ---------- storage helpers ---------- */
  function ours(k) { return MATCH.test(k) && !SKIP.test(k); }
  function readLocal() {
    var out = {}, keys = [];
    for (var i = 0; i < LS.length; i++) { var k = LS.key(i); if (k && ours(k)) keys.push(k); }
    keys.sort().forEach(function (k) { out[k] = LS.getItem(k); });
    return out;
  }
  function isEmpty(o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) return false; return true; }
  function sum(str) { var h = 5381; for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0; return str.length + ':' + h; }
  function getMeta() { try { return JSON.parse(LS.getItem(META) || 'null'); } catch (e) { return null; } }
  function setMeta(m) { try { rawSet.call(LS, META, JSON.stringify(m)); } catch (e) {} }
  function backup(data, who) {
    if (!data || isEmpty(data)) return;
    try { rawSet.call(LS, BACKUP, JSON.stringify({ at: new Date().toISOString(), uid: who || null, data: data })); } catch (e) {}
  }
  function applyData(data) {
    applying = true;
    try {
      var local = readLocal();
      for (var k in local) if (!(k in data)) rawRemove.call(LS, k);
      for (var j in data) if (ours(j) && typeof data[j] === 'string') rawSet.call(LS, j, data[j]);
    } finally { applying = false; }
  }
  function sameData(a, b) { return JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b)); }
  function sortKeys(o) { var out = {}; Object.keys(o || {}).sort().forEach(function (k) { out[k] = o[k]; }); return out; }

  /* ---------- network ---------- */
  function request(method, url, body, opts) {
    opts = opts || {};
    var ctl = window.AbortController ? new AbortController() : null;
    var t = ctl && opts.timeout ? setTimeout(function () { ctl.abort(); }, opts.timeout) : null;
    return fetch(url, {
      method: method, credentials: 'same-origin', keepalive: !!opts.keepalive, signal: ctl ? ctl.signal : undefined,
      headers: body ? { 'content-type': 'application/json' } : {}, body: body || undefined,
    }).then(function (r) {
      if (t) clearTimeout(t);
      return r.json().catch(function () { return {}; }).then(function (j) { j.__status = r.status; return j; });
    }, function (e) { if (t) clearTimeout(t); throw e; });
  }

  /* ---------- import from the old netlify.app address ---------- */
  function b64ToBytes(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function importFromHash() {
    var m = /[#&]bta-import=([zj])\.([\w-]+)/.exec(location.hash || '');
    if (!m) return Promise.resolve();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    var bytes;
    try { bytes = b64ToBytes(m[2]); } catch (e) { return Promise.resolve(); }
    var textP = m[1] === 'z'
      ? (window.DecompressionStream ? new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text() : Promise.reject())
      : Promise.resolve(new TextDecoder().decode(bytes));
    return textP.then(function (text) {
      var pkg = JSON.parse(text);
      if (!pkg || pkg.game !== GAME || !pkg.data) return;
      var added = 0;
      applying = true;
      try {
        for (var k in pkg.data) {
          if (ours(k) && typeof pkg.data[k] === 'string' && LS.getItem(k) === null) { rawSet.call(LS, k, pkg.data[k]); added++; }
        }
      } finally { applying = false; }
      // Already syncing on this browser? Upload the newly added keys, but let a newer cloud save win.
      var meta = getMeta();
      if (added && meta) { meta.dirty = true; meta.changedAt = 0; setMeta(meta); }
    }).catch(function () {});
  }

  /* ---------- deciding between this device and the cloud ---------- */
  // late = the game is already running, so never swap its data underneath it; ask instead.
  function reconcile(res, late) {
    uid = res.uid;
    var meta = getMeta(), local = readLocal(), hasLocal = !isEmpty(local);
    var now = Date.now();

    if (!res.data) {                                   // nothing in the cloud yet
      if (meta && meta.uid && meta.uid !== uid) {      // someone else's progress on this browser: don't upload it as yours
        if (late) return showBanner('other');
        backup(local, meta.uid); applyData({});
        setMeta({ uid: uid, rev: res.rev, dirty: false });
        return;
      }
      setMeta({ uid: uid, rev: res.rev, dirty: hasLocal, changedAt: now });
      if (hasLocal) push(false);                       // first upload, including progress from before cloud saves
      return;
    }

    if (!meta || meta.uid !== uid) {                   // first time on this browser, or a different player
      if (hasLocal && !sameData(local, res.data)) {
        if (late) return showBanner('newer', res);
        backup(local, meta && meta.uid);
      }
      applyData(res.data);
      setMeta({ uid: uid, rev: res.rev, dirty: false, sum: sum(JSON.stringify(sortKeys(res.data))) });
      return;
    }

    if (res.rev === meta.rev) { if (meta.dirty) push(false); return; }

    if (res.rev < meta.rev) {                          // the cloud copy was reset; put ours back
      meta.dirty = true; setMeta(meta); push(true); return;
    }

    // The cloud is newer (another device saved since this one last synced).
    var cloudTime = Date.parse(res.updatedAt || '') || 0;
    if (meta.dirty && (meta.changedAt || 0) > cloudTime) {   // this device changed more recently: keep it
      backup(res.data, uid); push(true); return;
    }
    if (late) return showBanner('newer', res);
    if (meta.dirty) backup(local, uid);
    applyData(res.data);
    setMeta({ uid: uid, rev: res.rev, dirty: false, sum: sum(JSON.stringify(sortKeys(res.data))) });
  }

  function pull(late) {
    return request('GET', API + '?game=' + GAME, null, { timeout: late ? 15000 : LOAD_TIMEOUT }).then(function (res) {
      if (res.__status === 401) { uid = null; return 'guest'; }
      if (res.__status !== 200) return 'offline';
      reconcile(res, late);
      return 'ok';
    }, function () { return 'offline'; });
  }

  /* ---------- uploading ---------- */
  function push(force, keepalive) {
    if (!uid || tooBig || stopped || leaving && !keepalive) return;
    if (inflight) { again = true; return; }
    var meta = getMeta() || { uid: uid, rev: 0 };
    var data = readLocal(), dataStr = JSON.stringify(data), s = sum(dataStr);
    if (!force && meta.sum === s && meta.rev) { meta.dirty = false; setMeta(meta); return; }   // nothing actually changed
    var body = JSON.stringify({ game: GAME, baseRev: meta.rev || 0, force: !!force, data: data });
    if (body.length > MAX_BYTES) { tooBig = true; toast('Your save is too big for cloud saves, so it stays on this device only.'); return; }
    var c0 = changes;
    inflight = true;
    request('PUT', API, body, { keepalive: keepalive && body.length < 60000, timeout: 20000 }).then(function (res) {
      inflight = false;
      var m = getMeta() || {};
      if (res.__status === 200) {
        m.uid = uid; m.rev = res.rev; m.sum = s;
        if (changes === c0) m.dirty = false; else schedule();
        setMeta(m);
      } else if (res.__status === 409) {
        showBanner('conflict', res);
      } else if (res.__status === 401) {
        uid = null;                                    // logged out elsewhere; keep the change for next time
      } else if (res.__status === 413) {
        tooBig = true; toast('Your save is too big for cloud saves, so it stays on this device only.');
      } else schedule();
      if (again) { again = false; schedule(); }
    }, function () { inflight = false; schedule(); });
  }
  function schedule() { if (!timer) timer = setTimeout(flush, PUSH_DELAY); }
  function flush(keepalive) {
    if (timer) { clearTimeout(timer); timer = null; }
    var m = getMeta();
    if (m && m.dirty) push(false, keepalive);
  }
  function markDirty() {
    if (applying || !started) return;
    changes++;
    var m = getMeta();
    if (!m) return;                                    // never synced on this browser yet; the next load uploads it
    m.dirty = true; m.changedAt = Date.now(); setMeta(m);
    if (uid) schedule();
  }

  /* ---------- watching the game's saves ---------- */
  if (LS && P && MATCH) {
    P.setItem = function (k, v) {
      var r = rawSet.apply(this, arguments);
      if (this === LS && ours(String(k))) markDirty();
      return r;
    };
    P.removeItem = function (k) {
      var had = this === LS && ours(String(k)) && LS.getItem(k) !== null;
      var r = rawRemove.apply(this, arguments);
      if (had) markDirty();
      return r;
    };
    P.clear = function () { var r = rawClear.apply(this, arguments); if (this === LS) markDirty(); return r; };
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { hiddenAt = Date.now(); flush(true); return; }
    // Back after a while: check whether another device saved in the meantime.
    if (uid && started && hiddenAt && Date.now() - hiddenAt > 30000) checkRemote();
  });
  window.addEventListener('pagehide', function () { flush(true); });

  function checkRemote() {
    request('GET', API + '?game=' + GAME + '&peek=1', null, { timeout: 10000 }).then(function (res) {
      if (res.__status !== 200) return;
      var m = getMeta();
      if (m && res.rev > (m.rev || 0)) pull(true);
    }, function () {});
  }

  /* ---------- banners ---------- */
  function css(el, s) { el.setAttribute('style', s); return el; }
  function button(label, primary, fn) {
    var b = css(document.createElement('button'),
      'font:600 14px/1.2 system-ui,sans-serif;padding:9px 14px;border-radius:8px;cursor:pointer;margin:4px;' +
      (primary ? 'background:#f2efe6;color:#141414;border:0' : 'background:transparent;color:#f2efe6;border:1px solid #777'));
    b.textContent = label; b.onclick = fn; return b;
  }
  function frame(text) {
    if (banner) banner.remove();
    banner = css(document.createElement('div'),
      'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483647;max-width:min(560px,calc(100vw - 24px));' +
      'background:#1b1b1b;color:#f2efe6;border:1px solid #444;border-radius:12px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.45);' +
      'font:15px/1.4 system-ui,sans-serif;text-align:center');
    var p = document.createElement('div'); p.textContent = text; p.style.marginBottom = '8px';
    banner.appendChild(p);
    document.body.appendChild(banner);
    return banner;
  }
  function close() { if (banner) { banner.remove(); banner = null; } }
  function useCloud() {
    stopped = true; leaving = true;
    request('GET', API + '?game=' + GAME, null, { timeout: 15000 }).then(function (res) {
      if (res.__status !== 200 || !res.data) { stopped = false; leaving = false; return toast('Couldn’t load the other save. Try again in a minute.'); }
      backup(readLocal(), uid);
      applyData(res.data);
      setMeta({ uid: res.uid, rev: res.rev, dirty: false, sum: sum(JSON.stringify(sortKeys(res.data))) });
      location.reload();
    }, function () { stopped = false; leaving = false; toast('Couldn’t reach the cloud. Try again in a minute.'); });
  }
  function keepThis(res) { close(); if (res && res.data) backup(res.data, uid); var m = getMeta() || {}; m.uid = uid; m.dirty = true; setMeta(m); push(true); }
  function showBanner(kind, res) {
    var b;
    if (kind === 'other') {
      b = frame('This browser has another player’s progress on it. Reload to switch to your own save.');
      b.appendChild(button('Reload', true, function () { var m = getMeta(); backup(readLocal(), m && m.uid); applyData({}); setMeta({ uid: uid, rev: 0, dirty: false }); location.reload(); }));
      return;
    }
    var when = res && res.updatedAt ? ' (' + new Date(res.updatedAt).toLocaleString() + ')' : '';
    b = frame(kind === 'conflict'
      ? 'Your save changed on another device' + when + '. Which one do you want to keep?'
      : 'There’s a newer save from another device' + when + '.');
    b.appendChild(button(kind === 'conflict' ? 'Use the other device’s save' : 'Load the newer save', true, useCloud));
    b.appendChild(button(kind === 'conflict' ? 'Keep this one' : 'Keep playing here', false, function () { keepThis(res); }));
  }
  function toast(text) {
    var b = frame(text);
    b.appendChild(button('OK', false, close));
    setTimeout(function () { if (banner === b) close(); }, 9000);
  }

  /* ---------- start the game ---------- */
  function runGame() {
    if (started) return;
    started = true;
    var src = document.querySelector('script[type="text/x-bta-game"]');
    if (!src) return;
    var s = document.createElement('script');
    s.textContent = src.textContent;
    document.body.appendChild(s);
  }

  if (!LS || !MATCH || !window.fetch || !window.Promise) { document.addEventListener('DOMContentLoaded', runGame); return; }

  window.BTA_CLOUD = { game: GAME, status: function () { return { uid: uid, meta: getMeta(), started: started }; }, flush: function () { flush(false); } };

  var ready = new Promise(function (r) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', r); else r(); });
  ready.then(function () {
    var app = document.getElementById('app');
    if (app && !app.innerHTML.trim()) app.innerHTML = '<p style="text-align:center;opacity:.6;margin:40vh 0 0;font:15px system-ui,sans-serif">Loading your save…</p>';
    return importFromHash();
  }).then(function () { return pull(false); }).then(function (state) {
    runGame();
    if (state === 'offline') setTimeout(function () { pull(true); }, 15000);   // try again once the game is up
  }, function () { runGame(); });
})();
