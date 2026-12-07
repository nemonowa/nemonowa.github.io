// マイクラの文字の装飾（mc-* の class・§ の書式）をどのページでも使えるよう、共通の CSS と JS を読み込む
(function () {
  if (document.querySelector('link[href="/mctext.css"]')) return;
  var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/mctext.css"; document.head.appendChild(l);
  var s = document.createElement("script"); s.src = "/mctext.js"; s.defer = true; document.head.appendChild(s);
})();
// 名称：NeoScripts ("C:\nexusource\admin\project-neo\nexusource.github.io\scripts.js")
// 説明：メニューの表示・非表示を切り替える関数。
// 著作：Creat by nemo. Copyright © SoraFlete. All Rights Resarved.

function toggleMenu(menuId) {
  const menus = document.querySelectorAll(".menu");
  menus.forEach((menu) => {
    if (menu.id === menuId) {
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    } else {
      menu.style.display = "none";
    }
  });
}

// 右の角：ページの一番上（0）・一番下（1）へ
function uiScroll(end) {
  var smooth = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  window.scrollTo({ top: end ? document.documentElement.scrollHeight : 0, behavior: smooth ? "smooth" : "auto" });
}

// 左下の角：このページのリンクをコピーする
function uiCopyLink() {
  var url = location.href, t = document.getElementById("ui-toast");
  function done(msg) { if (!t) return; t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 1800); }
  function legacy() { var a = document.createElement("textarea"); a.value = url; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); done(ok ? "リンクをコピーしました" : "コピーできませんでした"); }
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { done("リンクをコピーしました"); }, legacy);
  else legacy();
}

// 角のボタンは Enter・スペースでも押せる
document.addEventListener("keydown", function (e) {
  var b = e.target;
  if ((e.key === "Enter" || e.key === " ") && b.classList && b.classList.contains("button") && b.getAttribute("role") === "button") { e.preventDefault(); b.click(); }
});

// 表示の明るさ：保存した選択を最初に当てる（未選択なら属性なし＝既定の暗い表示）
function neoGetTheme() { try { return localStorage.getItem("nx-theme"); } catch (e) { return null; } }
function neoApplyTheme(t) {
  var r = document.documentElement;
  if (t === "light" || t === "dark") { r.setAttribute("data-theme", t); r.setAttribute("data-wk-theme", t); }
  else { r.removeAttribute("data-theme"); r.removeAttribute("data-wk-theme"); }
  var b = document.querySelector("#site-header .sh-theme");
  if (b) { var light = t === "light"; b.textContent = light ? "☾" : "☀"; b.setAttribute("aria-label", light ? "暗い表示に切り替える" : "明るい表示に切り替える"); }
}
neoApplyTheme(neoGetTheme());

// ヘッダーの検索と明るさの切り替えを結び付ける
function bindHeaderTools(root) {
  var b = root.querySelector(".sh-theme");
  if (b) b.addEventListener("click", function () {
    var t = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    try { localStorage.setItem("nx-theme", t); } catch (e) {}
    neoApplyTheme(t);
  });
  var f = root.querySelector(".sh-search");
  if (f) f.addEventListener("submit", function (ev) {
    var w = f.querySelector(".sh-search-input").value.trim();
    if (!w) { ev.preventDefault(); return; }
    f.querySelector('input[name="q"]').value = "site:" + location.host + " " + w;
  });
  neoApplyTheme(neoGetTheme());
}

// サイトのルート（この scripts.js がある場所）。どの深さのページから読んでも、移した先でも同じ所を指す
const SITE_ROOT = new URL(".", document.currentScript ? document.currentScript.src : location.href);

// ヘッダーのナビゲーションで、今いるページ（とその配下）に印を付ける
function markCurrentNav(root) {
  var here = location.pathname.replace(/index\.html$/, "");
  var best = null, bestLen = 0;
  root.querySelectorAll(".sh-nav a").forEach(function (a) {
    var p = new URL(a.getAttribute("href"), location.origin).pathname.replace(/index\.html$/, "");
    if (here.indexOf(p) === 0 && p.length > bestLen) { best = a; bestLen = p.length; }
  });
  if (best) best.setAttribute("aria-current", "page");
}

// header.html を読み込む
fetch(new URL("header.html", SITE_ROOT))
  .then((response) => response.text())
  .then((data) => {
    { const el = document.getElementById("header"); if (el) { el.innerHTML = data; markCurrentNav(el); bindHeaderTools(el); } }
  })
  .catch((error) => console.error("Error loading header:", error));

// footer.html を読み込む
fetch(new URL("footer.html", SITE_ROOT))
  .then((response) => response.text())
  .then((data) => {
    { const el = document.getElementById("footer"); if (el) el.innerHTML = data; }
  })
  .catch((error) => console.error("Error loading footer:", error));

// ui.html を読み込む
fetch(new URL("ui.html", SITE_ROOT))
  .then((response) => response.text())
  .then((data) => {
    { const el = document.getElementById("ui"); if (el) { el.innerHTML = data; } }
  })
  .catch((error) => console.error("Error loading UI:", error));

// HTMLのタイトルをファイル名に同期させる
let currentFileName = decodeURIComponent(
  location.pathname.split("/").pop() || "empty.html"
);
currentFileName = currentFileName.replace(/\.[^/.]+$/, "");

// 既存の<title>を優先、なければファイル名を設定
if (!document.title || document.title.trim() === "") {
  document.title = currentFileName;
}

// og:image をファイル名に応じて動的に設定する処理（修正版）
const customImage = location.pathname.replace(/\.html$/, ".png"); // ★ 相対パスを明示
const defaultImage = "/icon.png"; // ★ 絶対パスに変更（ルートにあると仮定）

function setOgImage(path) {
  const metaTag = document.querySelector('meta[property="og:image"]');
  if (metaTag) {
    metaTag.setAttribute("content", path);
  } else {
    const newMeta = document.createElement("meta");
    newMeta.setAttribute("property", "og:image");
    newMeta.setAttribute("content", path);
    document.head.appendChild(newMeta);
  }
}

fetch(customImage, { method: "HEAD" })
  .then((response) => {
    setOgImage(response.ok ? customImage : defaultImage);
  })
  .catch(() => {
    setOgImage(defaultImage);
  });

// 表の列幅をユーザーが変えられるようにする：本文の表の見出しの右端をドラッグ。ダブルクリックで元に戻す。
// 幅はページごと・表ごとに localStorage に残す。
(function () {
  function key(ti, ci) { return "colw:" + location.pathname + ":" + ti + ":" + ci; }
  function setup() {
    document.querySelectorAll("main table").forEach(function (table, ti) {
      var head = table.tHead && table.tHead.rows[table.tHead.rows.length - 1];
      if (!head || table.dataset.colResize === "off") return;
      [].forEach.call(head.cells, function (th, ci) {
        if (th.querySelector(".col-rs")) return;
        th.classList.add("col-rs-host");
        try { var saved = localStorage.getItem(key(ti, ci)); if (saved) { th.style.width = th.style.minWidth = saved + "px"; } } catch (e) {}
        var h = document.createElement("span");
        h.className = "col-rs"; h.title = "ドラッグで列幅を変更（ダブルクリックで戻す）";
        h.setAttribute("aria-hidden", "true");
        h.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); });
        h.addEventListener("dblclick", function (e) {
          e.stopPropagation(); th.style.width = th.style.minWidth = "";
          try { localStorage.removeItem(key(ti, ci)); } catch (x) {}
        });
        h.addEventListener("pointerdown", function (e) {
          e.preventDefault(); e.stopPropagation();
          var x0 = e.clientX, w0 = th.getBoundingClientRect().width;
          h.setPointerCapture(e.pointerId); h.classList.add("dragging"); document.body.classList.add("col-resizing");
          function move(ev) { var w = Math.max(40, Math.round(w0 + ev.clientX - x0)); th.style.width = th.style.minWidth = w + "px"; }
          function up() {
            h.removeEventListener("pointermove", move); h.removeEventListener("pointerup", up); h.removeEventListener("pointercancel", up);
            h.classList.remove("dragging"); document.body.classList.remove("col-resizing");
            try { localStorage.setItem(key(ti, ci), parseInt(th.style.width, 10)); } catch (x) {}
          }
          h.addEventListener("pointermove", move); h.addEventListener("pointerup", up); h.addEventListener("pointercancel", up);
        });
        th.appendChild(h);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
  // 後から描かれる表（一覧を JS で作るページ）にも付ける
  new MutationObserver(function () { clearTimeout(setup.t); setup.t = setTimeout(setup, 200); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();

// 文章ページの「汎用記入枠」（white-space: pre-wrap の div）を読みやすくする：
// ソースの字下げを取り除き、「## 」で始まる行を見出しに、URL と [文字](URL) をリンクにする。
(function () {
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function inline(t) {
    var out = "", re = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>()]+)/g, last = 0, m;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index));
      var url = m[2] || m[3], label = m[1] ? m[1].replace(/__/g, "") : url;
      out += '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + "</a>";
      last = re.lastIndex;
    }
    return out + esc(t.slice(last));
  }
  function run() {
    document.querySelectorAll('main > div[style*="pre-wrap"]').forEach(function (d) {
      if (d.dataset.nxProse || d.children.length) return;
      var lines = d.textContent.replace(/^\s*\n|\n\s*$/g, "").split("\n");
      var ind = Math.min.apply(null, lines.filter(function (l) { return l.trim(); }).map(function (l) { return l.match(/^\s*/)[0].length; }).concat([1e9]));
      if (ind === 1e9) ind = 0;
      var html = lines.map(function (l) {
        l = l.slice(ind);
        var h = l.match(/^##+\s+(.*)$/);
        return h ? "<h2>" + inline(h[1]) + "</h2>" : inline(l);
      }).join("\n").replace(/<\/h2>\n/g, "</h2>");
      d.innerHTML = html;
      d.removeAttribute("style");
      d.className = (d.className + " nx-prose").trim();
      d.dataset.nxProse = "1";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

// ページの見出し帯：本文の最初の h1 を、neo のタイトル画像を敷いた帯へ移す（ページごとに画像を固定で選ぶ）
(function () {
  var HEROES = ["hero-sea", "hero-palace", "hero-falls", "hero-village"];
  function run() {
    var main = document.querySelector("body > main");
    if (!main || main.classList.contains("wk") || document.querySelector(".nx-hero")) return;
    var h1 = main.firstElementChild;
    if (!h1 || h1.tagName !== "H1") return;
    var path = location.pathname, sum = 0;
    for (var i = 0; i < path.length; i++) sum = (sum * 31 + path.charCodeAt(i)) >>> 0;
    var name = main.dataset.hero || HEROES[sum % HEROES.length];
    var hero = document.createElement("div");
    hero.className = "nx-hero";
    hero.style.setProperty("--hero", "url(" + new URL("source/asset/site/" + name + ".webp", SITE_ROOT) + ")");
    hero.style.setProperty("--hero-s", "url(" + new URL("source/asset/site/" + name + "-s.webp", SITE_ROOT) + ")");
    var inner = document.createElement("div");
    inner.className = "nx-hero-inner";
    inner.appendChild(h1);
    hero.appendChild(inner);
    main.parentNode.insertBefore(hero, main);
    main.classList.add("has-hero");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

// パンくずリスト：見出しの上に「ホーム › 区画 › このページ」を出す（wiki は自前のものを持つので除く）
(function () {
  var SECTIONS = [
    ["/source/page/arsenal/", "格納庫"],
    ["/source/page/worlds/", "配布ワールド"],
    ["/source/page/updates/", "更新情報"],
    ["/source/page/players/", "艦員名簿"],
    ["/source/page/feedback/", "要望・報告"],
    ["/source/page/bug/", "バグトラッカー"],
  ];
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }
  function run() {
    var main = document.querySelector("body > main");
    if (!main || main.classList.contains("wk") || main.classList.contains("portal") || document.querySelector(".nx-crumb")) return;
    var path = decodeURIComponent(location.pathname).replace(/index\.html$/, "");
    var trail = [["/nexus.html", "ホーム"]];
    var sec = SECTIONS.filter(function (s) { return path.indexOf(s[0]) === 0; })[0];
    var h1 = document.querySelector(".nx-hero h1") || main.querySelector("h1");
    var here = h1 ? h1.textContent.replace(/^[^\w\u3040-\u30ff\u4e00-\u9fff]+/, "").trim() : document.title.split(" - ")[0];
    if (sec) {
      if (path === sec[0]) here = sec[1];
      else trail.push(sec);
    } else if (path.indexOf("/source/page/") === 0) {
      trail.push(["/nexus.html#articles", "記事・ツール"]);
    }
    var nav = el("nav", { "class": "nx-crumb", "aria-label": "現在地" });
    var ol = el("ol");
    trail.forEach(function (t) { var li = el("li"); li.appendChild(el("a", { href: t[0] }, t[1])); ol.appendChild(li); });
    var last = el("li", { "aria-current": "page" }, here);
    ol.appendChild(last);
    nav.appendChild(ol);
    var inner = document.querySelector(".nx-hero-inner");
    if (inner) inner.insertBefore(nav, inner.firstChild); else main.insertBefore(nav, main.firstChild);
  }
  // 見出し帯を作る処理の後に走らせる
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(run, 0); }); else setTimeout(run, 0);
})();

// 背景の色を時刻に合わせて変える（深夜は濃紺、朝は明るい青、夕方は紫がかった色）。10分ごとに塗り直す
(function () {
  var KEYS = [
    [0, "#06203a", "#000a14"], [5, "#24365f", "#0a1430"], [7, "#3a7aa3", "#0e3450"],
    [12, "#0a82ad", "#00314c"], [16, "#005f80", "#001d2e"], [18, "#5e4a78", "#191530"],
    [20, "#0d2d55", "#030e1e"], [24, "#06203a", "#000a14"],
  ];
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mix(a, b, u) { a = rgb(a); b = rgb(b); return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * u); }).join(",") + ")"; }
  function paint() {
    var d = new Date(), h = d.getHours() + d.getMinutes() / 60, i = 0;
    while (KEYS[i + 1][0] <= h) i++;
    var a = KEYS[i], b = KEYS[i + 1], u = (h - a[0]) / (b[0] - a[0]), s = document.documentElement.style;
    s.setProperty("--bg-top", mix(a[1], b[1], u));
    s.setProperty("--bg-bottom", mix(a[2], b[2], u));
  }
  paint();
  setInterval(paint, 10 * 60 * 1000);
})();
