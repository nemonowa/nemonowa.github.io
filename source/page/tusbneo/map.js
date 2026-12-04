// ワールドの地図（map.html）。画像は map/<世界>/iso/<段>/<tx>_<ty>.png（256×256。段 0 が原寸、1 つ上がるごとに半分）。
// 画像は nexus.neo の axiom-blueprint-builder スキルの scripts/iso_tiles.mjs で作る。印は frames.html から読む。
(function () {
  var box = document.getElementById('wmap'); if (!box) return;
  var cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), sel = box.querySelector('select[aria-label=世界]'), csel = box.querySelector('select[aria-label=高さ]'), pos = box.querySelector('.wmap-pos'), pop = box.querySelector('.wmap-pop');
  var NAMES = { overworld: '地上', the_nether: 'ネザー', the_end: 'エンド' };
  var IDX = null, DIM = 'overworld', CUT = 0, view = { x: 0, y: 0, s: 0.1 }, tiles = {}, marks = [], showLabel = true, hover = null, T = 256, Y0 = 64;
  // 画像の座標（原寸の画素）：ブロック (x,y,z) の上面の中心 = (2(x−z)+2, x+z−2y+1)。南東の斜め上から見下ろした形
  function iso(x, y, z) { return [2 * (x - z) + 2, x + z - 2 * y + 1]; }
  function dpr() { return window.devicePixelRatio || 1; }
  function resize() { var r = box.getBoundingClientRect(); cv.width = r.width * dpr(); cv.height = r.height * dpr(); draw(); }
  function scr(px, py) { return [(px - view.x) * view.s * dpr() + cv.width / 2, (py - view.y) * view.s * dpr() + cv.height / 2]; }
  function pix(sx, sy) { return [view.x + (sx * dpr() - cv.width / 2) / (view.s * dpr()), view.y + (sy * dpr() - cv.height / 2) / (view.s * dpr())]; }
  // 画面の点 → ワールドの x・z（高さ 64 の面として見た値）
  function wld(sx, sy) { var p = pix(sx, sy), a = p[0] / 2 - 1, b = p[1] - 1 + 2 * Y0; return [(a + b) / 2, (b - a) / 2]; }
  function img(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.onerror = function () { cb(null); }; i.src = src; return i; }
  var req = 0; function draw() { if (!req) req = requestAnimationFrame(function () { req = 0; paint(); }); }
  function tile(L, k) { var key = DIM + '/' + cur().key + '/' + L + '/' + k, t = tiles[key]; if (!t) { t = tiles[key] = { img: null }; img('map/' + DIM + '/iso/' + cur().key + '/' + L + '/' + k + '.png', function (i) { t.img = i; draw(); }); } return t; }
  function layer(D, L, load, dry) {
    var d = dpr(), n = T * Math.pow(2, L), have = D.sets[L], p0 = pix(0, 0), p1 = pix(cv.width / d, cv.height / d), ok = true;
    for (var ty = Math.floor(p0[1] / n); ty <= Math.floor(p1[1] / n); ty++) for (var tx = Math.floor(p0[0] / n); tx <= Math.floor(p1[0] / n); tx++) {
      var k = tx + '_' + ty; if (!have[k]) continue;
      var t = load ? tile(L, k) : tiles[DIM + '/' + cur().key + '/' + L + '/' + k]; if (!t || !t.img) { ok = false; continue; } if (dry) continue;
      var a = scr(tx * n, ty * n), w = n * view.s * d; ctx.drawImage(t.img, Math.floor(a[0]), Math.floor(a[1]), Math.ceil(w) + 1, Math.ceil(w) + 1);
    }
    return ok;
  }
  function paint() {
    var d = dpr(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    var D = IDX && IDX.dims[DIM] && cur(); if (!D) return;
    ctx.imageSmoothingEnabled = view.s < 1;
    var L = Math.max(0, Math.min(D.levels - 1, Math.floor(Math.log2(1 / (view.s * d)))));
    if (!layer(D, L, true, true) && L < D.levels - 1) layer(D, D.levels - 1, true);   // 読み込み中だけ、いちばん粗い段で埋める
    layer(D, L, true);
    // 印
    ctx.font = (12 * d) + 'px sans-serif'; ctx.textBaseline = 'middle';
    marks.forEach(function (m) {
      if (m.dim !== DIM) return; var q = iso(m.x, m.y, m.z), a = scr(q[0], q[1]); if (a[0] < -50 || a[1] < -50 || a[0] > cv.width + 50 || a[1] > cv.height + 50) return;
      var on = hover === m;
      ctx.beginPath(); ctx.arc(a[0], a[1], (on ? 7 : 5) * d, 0, 7); ctx.fillStyle = m.spawn ? '#ffd27a' : '#ff5a5a'; ctx.fill(); ctx.lineWidth = 2 * d; ctx.strokeStyle = '#000a'; ctx.stroke();
      if (showLabel && (view.s >= 0.06 || on)) { ctx.lineWidth = 3 * d; ctx.strokeStyle = '#000c'; ctx.strokeText(m.name, a[0] + 9 * d, a[1]); ctx.fillStyle = '#fff'; ctx.fillText(m.name, a[0] + 9 * d, a[1]); }
    });
  }
  function fit() { var D = IDX && IDX.dims[DIM] && cur(); if (!D) return; var b = D.bbox, r = box.getBoundingClientRect(), w = b[2] - b[0], h = b[3] - b[1];
    view = { x: b[0] + w / 2, y: b[1] + h / 2, s: Math.min(r.width / w, r.height / h) * 0.95 }; draw(); }
  function cur() { return IDX.dims[DIM].cuts[CUT]; }
  function setDim(d, c) {
    DIM = d; sel.value = d; var cs = IDX.dims[d].cuts; CUT = 0; cs.forEach(function (x, i) { if (x.key === c) CUT = i; });
    csel.innerHTML = ''; cs.forEach(function (x, i) { var o = document.createElement('option'); o.value = i; o.textContent = x.y === null ? 'すべて' : '高さ ' + x.y + ' まで'; csel.appendChild(o); });
    csel.value = CUT; csel.hidden = cs.length < 2;
    cs.forEach(function (D) { if (!D.sets) { D.sets = {}; Object.keys(D.tiles).forEach(function (L) { var o = D.sets[L] = {}; D.tiles[L].forEach(function (k) { o[k] = 1; }); }); } });
  }
  function goTo(x, y, z, s) { var q = iso(x, y, z); view.x = q[0]; view.y = q[1]; view.s = s; }
  function writeHash() { var c = wld(box.clientWidth / 2, box.clientHeight / 2); history.replaceState(null, '', '#d=' + DIM + '&c=' + cur().key + '&x=' + Math.round(c[0]) + '&z=' + Math.round(c[1]) + '&s=' + (+view.s.toFixed(3))); }
  function readHash() { var h = {}; location.hash.slice(1).split('&').forEach(function (kv) { var p = kv.split('='); if (p[1] !== undefined) h[p[0]] = decodeURIComponent(p[1]); }); return h; }
  function goHash() {
    var h = readHash(); if (h.d && IDX.dims[h.d]) setDim(h.d, h.c);
    if (h.x !== undefined && h.z !== undefined) { var hx = +h.x, hz = +h.z; hover = marks.filter(function (m) { return m.dim === DIM && Math.abs(m.x - hx) < 3 && Math.abs(m.z - hz) < 3; })[0] || null;
      goTo(hx, h.y !== undefined ? +h.y : hover ? hover.y : Y0, hz, h.s ? +h.s : 1); if (hover) showPop(hover); draw(); } else fit();
  }
  function showPop(m) {
    pop.hidden = false; pop.innerHTML = ''; var b = document.createElement('b'); b.textContent = m.name; pop.appendChild(b);
    if (m.text) { var p = document.createElement('p'); p.textContent = m.text; pop.appendChild(p); }
    var c = document.createElement('code'); c.textContent = m.tp; pop.appendChild(c);
    var a = document.createElement('a'); a.href = 'frames.html'; a.textContent = 'フレーム図鑑で見る'; pop.appendChild(a);
  }
  // 操作
  var drag = null, pts = {};
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.offsetX, e.offsetY]; drag = { x: e.offsetX, y: e.offsetY, vx: view.x, vy: view.y, moved: false }; });
  cv.addEventListener('pointermove', function (e) {
    var w = wld(e.offsetX, e.offsetY); pos.textContent = 'x ' + Math.floor(w[0]) + '  z ' + Math.floor(w[1]) + '（高さ ' + Y0 + '）';
    var ids = Object.keys(pts);
    if (ids.length === 2 && pts[e.pointerId]) {   // 2 本指で拡大縮小
      var o = pts[ids[0] == e.pointerId ? ids[1] : ids[0]], p = pts[e.pointerId], d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(e.offsetX - o[0], e.offsetY - o[1]);
      if (d0 > 0) zoomAt((o[0] + e.offsetX) / 2, (o[1] + e.offsetY) / 2, d1 / d0); pts[e.pointerId] = [e.offsetX, e.offsetY]; if (drag) drag.moved = true; return;
    }
    if (drag) { if (Math.abs(e.offsetX - drag.x) + Math.abs(e.offsetY - drag.y) > 4) drag.moved = true; view.x = drag.vx - (e.offsetX - drag.x) / view.s; view.y = drag.vy - (e.offsetY - drag.y) / view.s; draw(); return; }
    var near = pick(e.offsetX, e.offsetY); if (near !== hover) { hover = near; cv.style.cursor = near ? 'pointer' : 'grab'; draw(); }
  });
  function end(e) { delete pts[e.pointerId]; if (drag && !drag.moved) { var m = pick(e.offsetX, e.offsetY); if (m) showPop(m); else pop.hidden = true; } if (drag && drag.moved) writeHash(); drag = null; }
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  function zoomAt(px, py, f) { var a = pix(px, py); view.s = Math.max(1 / 256, Math.min(8, view.s * f)); var b = pix(px, py); view.x += a[0] - b[0]; view.y += a[1] - b[1]; draw(); }
  cv.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.0015)); clearTimeout(cv._t); cv._t = setTimeout(writeHash, 300); }, { passive: false });
  function pick(px, py) { var best = null, bd = 12; marks.forEach(function (m) { if (m.dim !== DIM) return; var q = iso(m.x, m.y, m.z), a = scr(q[0], q[1]), dd = Math.hypot(a[0] / dpr() - px, a[1] / dpr() - py); if (dd < bd) { bd = dd; best = m; } }); return best; }
  csel.addEventListener('change', function () { CUT = +csel.value; draw(); writeHash(); });
  sel.addEventListener('change', function () { setDim(sel.value); pop.hidden = true; fit(); writeHash(); });
  box.querySelector('[data-act=fit]').onclick = function () { pop.hidden = true; hover = null; fit(); writeHash(); };
  box.querySelector('[data-act=label]').onchange = function (e) { showLabel = e.target.checked; draw(); };
  window.addEventListener('hashchange', goHash);
  new ResizeObserver(resize).observe(box);
  // フレーム図鑑から印を読む（見出しで世界を分ける：ネザー・エンド、それ以外は地上）
  function loadMarks() {
    return fetch('frames.html').then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), dim = 'overworld';
      doc.querySelectorAll('#content h2, #content dl.isl dt, #content p').forEach(function (el) {
        if (el.tagName === 'H2') { var h = el.textContent; dim = /ネザー/.test(h) ? 'the_nether' : /エンド/.test(h) ? 'the_end' : 'overworld'; if (el.nextElementSibling && el.nextElementSibling.tagName === 'P') add(el.childNodes[0].textContent.trim(), el.nextElementSibling, dim, true); return; }
        if (el.tagName === 'DT') add(el.textContent.trim(), el.nextElementSibling, dim, false);
      });
      function add(name, dd, dim, spawn) {
        if (!dd) return; var c = dd.querySelector('code.tp'); if (!c) return; var m = c.textContent.match(/\/tp\s+(-?[\d.]+)\s+(\S+)\s+(-?[\d.]+)/); if (!m) return;
        var text = ''; dd.childNodes.forEach(function (n) { if (n.nodeType === 3) text += n.textContent; else if (n.tagName !== 'CODE' && n.tagName !== 'SMALL' && n.tagName !== 'BR') text += n.textContent; });
        marks.push({ name: name, text: text.trim(), tp: c.textContent, x: Math.floor(+m[1]), y: isNaN(+m[2]) ? Y0 : Math.floor(+m[2]), z: Math.floor(+m[3]), dim: dim, spawn: spawn });
      }
    }).catch(function () {});
  }
  fetch('map/index.json').then(function (r) { return r.json(); }).then(function (j) {
    IDX = j; var dd = document.getElementById('wmap-date'); if (dd) dd.textContent = j.generated;
    Object.keys(j.dims).forEach(function (d) { var o = document.createElement('option'); o.value = d; o.textContent = NAMES[d] || d; sel.appendChild(o); });
    setDim('overworld'); resize(); return loadMarks();
  }).then(function () { goHash(); draw(); });
})();
