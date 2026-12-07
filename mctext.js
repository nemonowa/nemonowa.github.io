// マイクラの文字の装飾（どのページでも使える）。frame.js・scripts.js が読み込む。見た目は mctext.css
// 1. class="mc" の要素の中の § の書式（§6 金色・§l 太字・§k 読めない文字・§r 戻す など）を、mc-* の span に直す
// 2. §k（.mc-obfuscated）：ゲームと同じく、別の文字に絶えず入れ替える（幅は元の幅で固定）。画面に見えている物だけ動かす。動きを減らす設定の時はゆっくり入れ替える
// 3. data-tip="…" の要素にカーソルを置くと、ゲームのアイテムの説明のような枠を出す。§ の書式が使える。1行目が名前、改行（属性の中の改行か「\n」）の後は灰色の説明
(function () {
  if (window.__mctext) return; window.__mctext = true;
  var COLOR = { '0': 'black', '1': 'dark_blue', '2': 'dark_green', '3': 'dark_aqua', '4': 'dark_red', '5': 'dark_purple', '6': 'gold', '7': 'gray',
    '8': 'dark_gray', '9': 'blue', 'a': 'green', 'b': 'aqua', 'c': 'red', 'd': 'light_purple', 'e': 'yellow', 'f': 'white' };
  var FMT = { 'k': 'obfuscated', 'l': 'bold', 'm': 'strikethrough', 'n': 'underlined', 'o': 'italic' };

  function codes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), ns = [], n;
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('§') >= 0) ns.push(n);
    ns.forEach(function (t) {
      var parts = t.nodeValue.split(/§([0-9a-fk-or])/i), frag = document.createDocumentFragment(), color = '', fmt = [];
      for (var i = 0; i < parts.length; i++) {
        if (i % 2) {
          var c = parts[i].toLowerCase();
          if (COLOR[c]) { color = COLOR[c]; fmt = []; }        // 色を変えると書式も戻る（ゲームと同じ）
          else if (c === 'r') { color = ''; fmt = []; }
          else if (fmt.indexOf(FMT[c]) < 0) fmt.push(FMT[c]);
          continue;
        }
        if (!parts[i]) continue;
        if (!color && !fmt.length) { frag.appendChild(document.createTextNode(parts[i])); continue; }
        var s = document.createElement('span');
        s.className = [color && 'mc-' + color].concat(fmt.map(function (f) { return 'mc-' + f; })).filter(Boolean).join(' ');
        s.textContent = parts[i]; frag.appendChild(s);
      }
      t.parentNode.replaceChild(frag, t);
    });
  }

  function obfuscate() {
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
  }

  // 3. .mc-heads の中の見出し：かな・記号のつなぎを暗い灰色にし、漢字・カタカナ・英数の語を作品の色で残す（次元の副題「悠遠の巨石遺跡」の付け方）
  var SYM = '\u3000-\u303f\u30fb\uff01-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65\\s!-\\/:-@\\[-`{-~—–';
  var SPLIT = new RegExp('([\u3041-\u309f]+|[' + SYM + ']+)');
  var PART = /^(の|と|を|に|で|へ|や|は|が|も|から|まで|より|とは|では|には|との|への|での|からの|までの|って|など|ほか|か)$/;
  function heads(root) {
    root.querySelectorAll('h2,h3').forEach(function (h) {
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), ns = [], n;
      while ((n = w.nextNode())) { var e = n.parentElement, skip = false; for (; e && e !== h; e = e.parentElement) if (/(^| )mc-/.test(e.className) || /^(CODE|A|SMALL)$/.test(e.tagName)) skip = true; if (!skip) ns.push(n); }
      ns.forEach(function (t) {
        var parts = t.nodeValue.split(SPLIT), out = [], any = false;
        parts.forEach(function (x, i) {
          if (!x) return;
          var join = i % 2 === 1 && (PART.test(x) || !/[\u3041-\u309f]/.test(x)) && !(/^[._\-\/:]+$/.test(x) && /[A-Za-z0-9]$/.test(parts[i - 1] || '') && /^[A-Za-z0-9]/.test(parts[i + 1] || '')); // 1.21 や pack_format の記号は語の内
          if (!join) any = true;
          var last = out[out.length - 1];
          if (last && last.join === join) last.s += x; else out.push({ s: x, join: join });
        });
        if (!any || !out.some(function (o) { return o.join; })) return; // つなぎだけ、または無しの見出しはそのまま
        var f = document.createDocumentFragment();
        out.forEach(function (o) {
          if (o.join) { var s = document.createElement('span'); s.className = 'mc-join'; s.textContent = o.s; f.appendChild(s); }
          else f.appendChild(document.createTextNode(o.s));
        });
        t.parentNode.replaceChild(f, t);
      });
    });
  }  // ツールチップ：data-tip の要素の上でカーソルについて出る
  var tip = null, tipFor = null;
  function showTip(el, x, y) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'mc-tip mc'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip); }
    if (tipFor !== el) {
      tipFor = el; var lines = el.getAttribute('data-tip').split(/\n|\\n/);
      tip.textContent = ''; var h = document.createElement('div'); h.textContent = lines[0]; tip.appendChild(h);
      if (lines.length > 1) { var d = document.createElement('div'); d.className = 'mc-tip-desc'; d.textContent = lines.slice(1).join('\n'); tip.appendChild(d); }
      codes(tip);
    }
    var r = tip.getBoundingClientRect(), px = x + 14, py = y - 18;
    if (px + r.width > innerWidth - 4) px = x - 14 - r.width;
    if (py + r.height > innerHeight - 4) py = innerHeight - 4 - r.height;
    tip.style.left = Math.max(4, px) + 'px'; tip.style.top = Math.max(4, py) + 'px'; tip.classList.add('on');
  }
  function hideTip() { if (tip) tip.classList.remove('on'); tipFor = null; }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var el = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
    if (el) showTip(el, e.clientX, e.clientY); else if (tipFor) hideTip();
  }, { passive: true });
  document.addEventListener('pointerdown', hideTip, true); document.addEventListener('scroll', hideTip, true);
  // キーボードで選んだ時も出す
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) { var r = el.getBoundingClientRect(); showTip(el, r.right, r.top + r.height / 2); } });
  document.addEventListener('focusout', hideTip);

  function run() { document.querySelectorAll('.mc').forEach(codes); document.querySelectorAll('.mc-heads').forEach(heads); obfuscate(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
