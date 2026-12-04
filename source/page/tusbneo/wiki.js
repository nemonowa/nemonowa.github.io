// TUSB NEO 攻略wiki：並べ替え・絞り込み・検索・明暗の切り替え・狭い画面のメニュー
(function () {
  var root = document.documentElement;
  var tb = document.querySelector('.wk .tbtn');
  var order = ['', 'light', 'dark'], names = { '': '自動', light: '明', dark: '暗' };
  function showTheme() { if (tb) tb.title = '明るさ：' + names[root.dataset.wkTheme || ''] + '（押すと切り替え）'; }
  if (tb) tb.onclick = function () {
    var cur = root.dataset.wkTheme || '', nx = order[(order.indexOf(cur) + 1) % 3];
    if (nx) root.dataset.wkTheme = nx; else delete root.dataset.wkTheme;
    try { nx ? localStorage.setItem('wk-theme', nx) : localStorage.removeItem('wk-theme'); } catch (e) {}
    showTheme();
  };
  showTheme();

  var mb = document.querySelector('.wk .mbtn'), side = document.getElementById('side');
  if (mb && side) mb.onclick = function () {
    var open = side.classList.toggle('open'); mb.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  document.querySelectorAll('.wk table.sortable').forEach(function (t) {
    t.querySelectorAll('th').forEach(function (th, i) {
      th.tabIndex = 0;
      function sort() {
        var tbody = t.tBodies[0], rs = [].slice.call(tbody.rows), asc = th.getAttribute('aria-sort') !== 'ascending';
        t.querySelectorAll('th').forEach(function (x) { x.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
        function v(r) { var s = r.cells[i].textContent.replace(/,/g, '').trim(); var n = parseFloat(s); return isNaN(n) || !/^-?[\d.]/.test(s) ? s : n; }
        rs.sort(function (a, b) {
          var x = v(a), y = v(b);
          if (typeof x !== typeof y) return (typeof x === 'number' ? -1 : 1) * (asc ? 1 : -1);
          return (typeof x === 'number' ? x - y : String(x).localeCompare(String(y), 'ja')) * (asc ? 1 : -1);
        });
        rs.forEach(function (r) { tbody.appendChild(r); });
      }
      th.onclick = sort;
      th.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sort(); } };
    });
  });

  var kind = '', f = document.querySelector('.wk .flt'), cnt = null;
  if (f) { cnt = document.createElement('span'); cnt.className = 'cnt'; f.after(cnt); }
  function apply() {
    var q = f ? f.value.toLowerCase().trim() : '', shown = 0, all = 0;
    document.querySelectorAll('.wk article table:not(.kv) tbody tr').forEach(function (r) {
      all++;
      var ok = (!q || r.textContent.toLowerCase().indexOf(q) >= 0) && (!kind || (r.dataset.k !== undefined ? r.dataset.k : r.cells[1] && r.cells[1].textContent) === kind);
      r.style.display = ok ? '' : 'none'; if (ok) shown++;
    });
    if (cnt) cnt.textContent = shown + ' / ' + all + ' 件';
  }
  if (f) { f.oninput = apply; apply(); }
  document.querySelectorAll('.wk .tabs button').forEach(function (b) {
    b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false');
    b.onclick = function () {
      kind = b.dataset.k;
      document.querySelectorAll('.wk .tabs button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      apply();
      // 選んだ分類をアドレスに残す（左のメニューの分類から来た時・共有した時に同じ分類で開く）
      if (history.replaceState) history.replaceState(null, '', kind ? '#k=' + encodeURIComponent(kind) : location.pathname + location.search);
    };
  });
  function tabFromHash() {
    var m = /^#k=(.*)$/.exec(location.hash); if (!m) return;
    var k = decodeURIComponent(m[1]);
    document.querySelectorAll('.wk .tabs button').forEach(function (b) { if (b.dataset.k === k) b.click(); });
  }
  window.addEventListener('hashchange', tabFromHash); tabFromHash();

  function jump() {
    if (!location.hash) return;
    var e = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!e) return;
    var tr = e.closest('tr');
    document.querySelectorAll('.wk tr.hit-row').forEach(function (x) { x.classList.remove('hit-row'); });
    if (tr) { tr.classList.add('hit-row'); tr.scrollIntoView({ block: 'center' }); }
  }
  window.addEventListener('hashchange', jump); jump();

  var sr = document.getElementById('sres');
  if (sr && window.SI) {
    var q = (new URLSearchParams(location.search).get('q') || '').trim(), inp = document.querySelector('.wk .sf input');
    if (inp) inp.value = q;
    var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var ws = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = SI.filter(function (x) { var s = (x.t + ' ' + x.d).toLowerCase(); return ws.length && ws.every(function (w) { return s.indexOf(w) >= 0; }); });
    hits.sort(function (a, b) {
      var at = a.t.toLowerCase(), bt = b.t.toLowerCase(), w = ws[0] || '';
      return (bt === w) - (at === w) || (bt.indexOf(w) === 0) - (at.indexOf(w) === 0) || (bt.indexOf(w) >= 0) - (at.indexOf(w) >= 0);
    });
    sr.innerHTML = '<p>「' + esc(q) + '」の検索結果：' + hits.length + '件' + (hits.length > 300 ? '（先頭300件）' : '') + '</p>' +
      hits.slice(0, 300).map(function (h) { return '<div class="hit"><a href="' + esc(h.u) + '">' + esc(h.t) + '</a><small>' + esc(h.d) + '</small></div>'; }).join('');
  }
})();
// /tp の座標の横に「地図」のリンクを付ける（ワールドマップ map.html のその場所へ）。世界は直前の見出しで決める（ネザー・エンド、それ以外は地上）
(function () {
  if (document.getElementById('wmap')) return;
  var dim = 'overworld';
  document.querySelectorAll('#content h2, #content code.tp').forEach(function (el) {
    if (el.tagName === 'H2') { dim = /ネザー/.test(el.textContent) ? 'the_nether' : /エンド/.test(el.textContent) ? 'the_end' : 'overworld'; return; }
    var m = el.textContent.match(/\/tp\s+(-?[\d.]+)\s+(\S+)\s+(-?[\d.]+)/); if (!m) return;
    var a = document.createElement('a'); a.className = 'tpmap'; a.textContent = '地図';
    a.href = 'map.html#d=' + dim + '&x=' + Math.floor(+m[1]) + (isNaN(+m[2]) ? '' : '&y=' + Math.floor(+m[2])) + '&z=' + Math.floor(+m[3]) + '&s=1';
    el.after(a);
  });
})();

// §k（読めない文字）：ゲームと同じく、別の文字に絶えず入れ替える（幅は元の幅で固定）。画面に見えている物だけ動かす。動きを減らす設定の時はゆっくり入れ替える
(function () {
  var els = document.querySelectorAll('.mc-obfuscated'); if (!els.length) return;
  var slow = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HALF = '!"#$%&()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~';
  var FULL = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  var live = new Set();
  els.forEach(function (e) { e.dataset.obf = e.textContent; if (!e.hasAttribute('aria-label')) e.setAttribute('aria-label', '（読めない文字）'); });
  // 入れ替えた文字の幅が元と違っても周りの文字が動かないよう、1 行に収まっている物は元の幅で固定する（overflow:clip は下端を揃える位置を変えない）
  function lock() {
    els.forEach(function (e) {
      e.style.width = ''; e.style.display = ''; e.textContent = e.dataset.obf;
      if (e.getClientRects().length !== 1) return;
      var w = e.getBoundingClientRect().width;
      e.style.display = 'inline-block'; e.style.width = w + 'px'; e.style.whiteSpace = 'nowrap'; e.style.overflow = 'clip'; e.style.verticalAlign = 'baseline';
    });
  }
  lock();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(lock);
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(lock, 200); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) live.add(x.target); else live.delete(x.target); }); });
  els.forEach(function (e) { io.observe(e); });
  function pick(c) { var s = c.charCodeAt(0) < 0x2000 ? HALF : FULL; return c === ' ' ? ' ' : s[Math.floor(Math.random() * s.length)]; }
  setInterval(function () {
    live.forEach(function (e) { var t = e.dataset.obf, o = ''; for (var i = 0; i < t.length; i++) o += pick(t[i]); e.textContent = o; });
  }, slow ? 500 : 50);
})();
