// マイクラの文字の装飾（mc-* の class・§ の書式）をどのページでも使えるよう、共通の CSS と JS を読み込む
(function () {
  if (document.querySelector('link[href="/mctext.css"]')) return;
  var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/mctext.css"; document.head.appendChild(l);
  var s = document.createElement("script"); s.src = "/mctext.js"; s.defer = true; document.head.appendChild(s);
})();
// 名称：NeoFrame（独自の見た目を持つ単体ページへ、サイト共通の細い上の帯と下の帯だけを付ける）
// 使い方：<script src="/frame.js" defer></script> を head に置く。帯は Shadow DOM の中に作るので、
// ページの CSS と互いに影響しない。ページ側で帯を出したくない時は <body data-frame="off">。
(function () {
  var LINKS = [
    ["/source/page/arsenal/", "格納庫"],
    ["/source/page/worlds/", "配布ワールド"],
    ["/source/page/updates/", "更新情報"],
    ["/source/page/tusbneo/", "TUSB NEO wiki"],
    ["/source/page/feedback/", "要望・報告"],
    ["/source/page/board/", "掲示板"],
    ["/nexus.html#articles", "記事・ツール"],
  ];
  var CSS =
    ":host{all:initial;display:block;font-family:'DM Mono','Yu Gothic UI','Meiryo',sans-serif;line-height:1.4}" +
    ".bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;box-sizing:border-box;padding:8px clamp(12px,3vw,28px);" +
    "background:linear-gradient(180deg,rgba(0,10,20,.94),rgba(0,18,32,.9));color:#d8ecff;font-size:13px}" +
    ".top{border-bottom:1px solid rgba(143,211,255,.25)}.bottom{border-top:1px solid rgba(143,211,255,.2);justify-content:space-between}" +
    "a{color:#d8ecff;text-decoration:none;border-radius:5px;padding:4px 8px}a:hover{background:rgba(143,211,255,.14)}" +
    "a:focus-visible{outline:2px solid #4fb3ff}" +
    ".logo{padding:2px 4px}.logo img{display:block;height:22px;width:auto;image-rendering:pixelated}" +
    "nav{display:flex;flex-wrap:wrap;gap:2px;margin-left:auto}" +
    ".copy{color:#8aa9bd;font-size:11px}" +
    "@media (max-width:600px){nav a:not(:last-child){display:none}}";

  function bar(cls, html) {
    var host = document.createElement("div");
    host.setAttribute("data-neo-frame", cls);
    var root = host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + CSS + "</style><div class='bar " + cls + "'>" + html + "</div>";
    return host;
  }

  function run() {
    var body = document.body;
    if (!body || body.dataset.frame === "off" || document.querySelector("[data-neo-frame]") || document.getElementById("site-header")) return;
    var nav = LINKS.map(function (l) { return "<a href='" + l[0] + "'>" + l[1] + "</a>"; }).join("");
    var top = bar("top",
      "<a class='logo' href='/nexus.html' aria-label='Project NEXUS のホームへ'><img src='/source/asset/site/logo-nexus.png' alt='PROJECT-NEXUS'></a>" +
      "<nav aria-label='サイト内の主なページ'>" + nav + "</nav>");
    var bottom = bar("bottom",
      "<span class='copy'>Copyright © 2010-2027 SoraFlete. All Rights Reserved.</span>" +
      "<a href='/nexus.html'>← ホームへ戻る</a>");

    // body の外（html の直下）に置く。ページの body が flex・grid・余白を持っていても、その並びに混ざらない
    var html = document.documentElement;
    html.insertBefore(top, body);
    var cs = getComputedStyle(body);
    if (cs.overflow === "hidden" || cs.overflowY === "hidden") return; // 画面いっぱいの作品ページは下の帯を付けない
    // body の高さを固定していて中身がはみ出すページは、下の帯が本文に重ならないよう高さを中身に合わせる
    if (body.scrollHeight > body.offsetHeight + 2) { body.style.height = "auto"; body.style.minHeight = "100%"; }
    if (cs.display === "block") {
      // 中身が body の高さからはみ出すページでも本文の後ろへ来るよう、body の最後に置き、余白の外まで広げる
      var pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, pb = parseFloat(cs.paddingBottom) || 0;
      bottom.style.margin = Math.max(pb, 24) + "px -" + pr + "px -" + pb + "px -" + pl + "px";
      body.appendChild(bottom);
    } else {
      html.appendChild(bottom);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
