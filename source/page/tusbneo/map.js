// ワールドの地図（map.html）。画像は map/<世界>/r.X.Z.png（512×512・1 画素 = 1 ブロック）と overview.png（1/8）。
// 画像は nexus.neo の axiom-blueprint-builder スキルの scripts/region_tiles.mjs で作る。印は frames.html から読む。
(function () {
  var box = document.getElementById('wmap'); if (!box) return;
  var cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), sel = box.querySelector('select'), pos = box.querySelector('.wmap-pos'), pop = box.querySelector('.wmap-pop');
  var NAMES = { overworld: '地上', the_nether: 'ネザー', the_end: 'エンド' };
  var IDX = null, DIM = 'overworld', view = { x: 0, z: 0, s: 0.1 }, tiles = {}, overviews = {}, marks = [], showLabel = true, hover = null;
  function dpr() { return window.devicePixelRatio || 1; }
  function resize() { var r = box.getBoundingClientRect(); cv.width = r.width * dpr(); cv.height = r.height * dpr(); draw(); }
  function scr(x, z) { return [(x - view.x) * view.s * dpr() + cv.width / 2, (z - view.z) * view.s * dpr() + cv.height / 2]; }
  function wld(px, py) { return [view.x + (px * dpr() - cv.width / 2) / (view.s * dpr()), view.z + (py * dpr() - cv.height / 2) / (view.s * dpr())]; }
  function img(src, cb) { var i = new Image(); i.onload = function () { cb(i); }; i.onerror = function () { cb(null); }; i.src = src; return i; }
  var req = 0; function draw() { if (!req) req = requestAnimationFrame(function () { req = 0; paint(); }); }
  function paint() {
    var d = dpr(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    var D = IDX && IDX.dims[DIM]; if (!D) return;
    ctx.imageSmoothingEnabled = view.s < 1;
    var o = D.overview, ov = overviews[DIM];
    if (ov && ov.img) { var a = scr(o.x, o.z); ctx.drawImage(ov.img, a[0], a[1], o.w * o.scale * view.s * d, o.h * o.scale * view.s * d); }
    if (view.s >= 0.35) {   // 近い時は 1 ブロック 1 画素の画像を、見えている分だけ読む
      var p0 = wld(0, 0), p1 = wld(cv.width / d, cv.height / d);
      D.regions.forEach(function (r) {
        var rx = r[0], rz = r[1]; if (rx * 512 > p1[0] || rx * 512 + 512 < p0[0] || rz * 512 > p1[1] || rz * 512 + 512 < p0[1]) return;
        var k = DIM + '/' + rx + '.' + rz, t = tiles[k];
        if (!t) { t = tiles[k] = { img: null }; img('map/' + DIM + '/r.' + rx + '.' + rz + '.png', function (i) { t.img = i; draw(); }); }
        if (t.img) { var a = scr(rx * 512, rz * 512); ctx.clearRect(a[0], a[1], 512 * view.s * d, 512 * view.s * d); ctx.drawImage(t.img, a[0], a[1], 512 * view.s * d, 512 * view.s * d); }
      });
    }
    // 印
    ctx.font = (12 * d) + 'px sans-serif'; ctx.textBaseline = 'middle';
    marks.forEach(function (m) {
      if (m.dim !== DIM) return; var a = scr(m.x + 0.5, m.z + 0.5); if (a[0] < -50 || a[1] < -50 || a[0] > cv.width + 50 || a[1] > cv.height + 50) return;
      var on = hover === m;
      ctx.beginPath(); ctx.arc(a[0], a[1], (on ? 7 : 5) * d, 0, 7); ctx.fillStyle = m.spawn ? '#ffd27a' : '#ff5a5a'; ctx.fill(); ctx.lineWidth = 2 * d; ctx.strokeStyle = '#000a'; ctx.stroke();
      if (showLabel && (view.s >= 0.12 || on)) { ctx.lineWidth = 3 * d; ctx.strokeStyle = '#000c'; ctx.strokeText(m.name, a[0] + 9 * d, a[1]); ctx.fillStyle = '#fff'; ctx.fillText(m.name, a[0] + 9 * d, a[1]); }
    });
  }
  function fit() { var D = IDX && IDX.dims[DIM]; if (!D) return; var o = D.overview, r = box.getBoundingClientRect(), w = o.w * o.scale, h = o.h * o.scale;
    view = { x: o.x + w / 2, z: o.z + h / 2, s: Math.min(r.width / w, r.height / h) * 0.95 }; draw(); }
  function setDim(d) { DIM = d; sel.value = d; var D = IDX.dims[d]; if (!overviews[d]) { var ov = overviews[d] = { img: null }; img('map/' + d + '/overview.png', function (i) { ov.img = i; draw(); }); } }
  function writeHash() { history.replaceState(null, '', '#d=' + DIM + '&x=' + Math.round(view.x) + '&z=' + Math.round(view.z) + '&s=' + (+view.s.toFixed(3))); }
  function readHash() { var h = {}; location.hash.slice(1).split('&').forEach(function (kv) { var p = kv.split('='); if (p[1] !== undefined) h[p[0]] = decodeURIComponent(p[1]); }); return h; }
  function goHash() {
    var h = readHash(); if (h.d && IDX.dims[h.d]) setDim(h.d);
    if (h.x !== undefined && h.z !== undefined) { view.x = +h.x; view.z = +h.z; view.s = h.s ? +h.s : 2; hover = marks.filter(function (m) { return m.dim === DIM && Math.abs(m.x - view.x) < 3 && Math.abs(m.z - view.z) < 3; })[0] || null; if (hover) showPop(hover); draw(); } else fit();
  }
  function showPop(m) {
    pop.hidden = false; pop.innerHTML = ''; var b = document.createElement('b'); b.textContent = m.name; pop.appendChild(b);
    if (m.text) { var p = document.createElement('p'); p.textContent = m.text; pop.appendChild(p); }
    var c = document.createElement('code'); c.textContent = m.tp; pop.appendChild(c);
    var a = document.createElement('a'); a.href = 'frames.html'; a.textContent = 'フレーム図鑑で見る'; pop.appendChild(a);
  }
  // 操作
  var drag = null, pts = {};
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.offsetX, e.offsetY]; drag = { x: e.offsetX, y: e.offsetY, vx: view.x, vz: view.z, moved: false }; });
  cv.addEventListener('pointermove', function (e) {
    var w = wld(e.offsetX, e.offsetY); pos.textContent = 'x ' + Math.floor(w[0]) + '  z ' + Math.floor(w[1]);
    var ids = Object.keys(pts);
    if (ids.length === 2 && pts[e.pointerId]) {   // 2 本指で拡大縮小
      var o = pts[ids[0] == e.pointerId ? ids[1] : ids[0]], p = pts[e.pointerId], d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(e.offsetX - o[0], e.offsetY - o[1]);
      if (d0 > 0) zoomAt((o[0] + e.offsetX) / 2, (o[1] + e.offsetY) / 2, d1 / d0); pts[e.pointerId] = [e.offsetX, e.offsetY]; if (drag) drag.moved = true; return;
    }
    if (drag) { if (Math.abs(e.offsetX - drag.x) + Math.abs(e.offsetY - drag.y) > 4) drag.moved = true; view.x = drag.vx - (e.offsetX - drag.x) / view.s; view.z = drag.vz - (e.offsetY - drag.y) / view.s; draw(); return; }
    var near = pick(e.offsetX, e.offsetY); if (near !== hover) { hover = near; cv.style.cursor = near ? 'pointer' : 'grab'; draw(); }
  });
  function end(e) { delete pts[e.pointerId]; if (drag && !drag.moved) { var m = pick(e.offsetX, e.offsetY); if (m) showPop(m); else pop.hidden = true; } if (drag && drag.moved) writeHash(); drag = null; }
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  function zoomAt(px, py, f) { var a = wld(px, py); view.s = Math.max(1 / 128, Math.min(16, view.s * f)); var b = wld(px, py); view.x += a[0] - b[0]; view.z += a[1] - b[1]; draw(); }
  cv.addEventListener('wheel', function (e) { e.preventDefault(); zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.0015)); clearTimeout(cv._t); cv._t = setTimeout(writeHash, 300); }, { passive: false });
  function pick(px, py) { var best = null, bd = 12; marks.forEach(function (m) { if (m.dim !== DIM) return; var a = scr(m.x + 0.5, m.z + 0.5), dd = Math.hypot(a[0] / dpr() - px, a[1] / dpr() - py); if (dd < bd) { bd = dd; best = m; } }); return best; }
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
        marks.push({ name: name, text: text.trim(), tp: c.textContent, x: Math.floor(+m[1]), z: Math.floor(+m[3]), dim: dim, spawn: spawn });
      }
    }).catch(function () {});
  }
  fetch('map/index.json').then(function (r) { return r.json(); }).then(function (j) {
    IDX = j; var dd = document.getElementById('wmap-date'); if (dd) dd.textContent = j.generated;
    Object.keys(j.dims).forEach(function (d) { var o = document.createElement('option'); o.value = d; o.textContent = NAMES[d] || d; sel.appendChild(o); });
    setDim('overworld'); resize(); return loadMarks();
  }).then(function () { goHash(); draw(); });
})();
