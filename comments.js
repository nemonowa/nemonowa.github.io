// 名称：コメント欄（サイト共通）
// 説明：giscus（GitHub Discussions）のコメント欄を置く。読み込むだけで、そのページの終わり（main の末尾、無ければ body の末尾）に置く。
// 説明：data-manual を付けて読み込んだ時は自動では置かず、ページの側から NexusComments.mount(置き場所, 話題の名前) を呼ぶ（一覧の中の1件ごとに分ける時）。
// 説明：3つ目の引数 { category, categoryId, title:false } で分類を変え、見出しを省ける。話題の名前を渡さない時はページのパスごとに分かれる。最近のコメントの一覧は source/page/board/（.github/scripts/comments.py が集める）。
(() => {
  const me = document.currentScript;
  const GISCUS = {
    "data-repo": "nemonowa/nemonowa.github.io", "data-repo-id": "R_kgDOMXIIAw",
    "data-category": "Announcements", "data-category-id": "DIC_kwDOMXIIA84DMkpH",
    "data-strict": "1", "data-reactions-enabled": "1", "data-emit-metadata": "0", "data-input-position": "top",
    "data-theme": "preferred_color_scheme", "data-lang": "ja", "data-loading": "lazy", crossorigin: "anonymous",
  };

  function mount(target, term, opt = {}) {
    if (!target) return null;
    target.querySelector(":scope > .nx-comments")?.remove();
    const sec = document.createElement("section");
    sec.className = "nx-comments";
    sec.style.cssText = "margin:32px 0 8px;padding-top:8px;border-top:1px solid rgba(127,127,127,.3)";
    const h = document.createElement("h2");
    h.textContent = "コメント";
    const note = document.createElement("p");
    note.style.cssText = "font-size:.85em;opacity:.8";
    note.innerHTML = '書き込む前に<a href="/source/page/rules/">利用規約・投稿のルール</a>を読んでください（GitHub のアカウントが要ります）。' +
      '権利の侵害は<a href="/source/page/rules/#delete">削除の申し出</a>から。<a href="/source/page/board/">最近のコメント</a>';
    const g = document.createElement("script");
    g.src = "https://giscus.app/client.js";
    for (const [k, v] of Object.entries(GISCUS)) g.setAttribute(k, v);
    if (term) { g.setAttribute("data-mapping", "specific"); g.setAttribute("data-term", term); }
    else g.setAttribute("data-mapping", "pathname");
    g.async = true;
    if (opt.category) { g.setAttribute("data-category", opt.category); g.setAttribute("data-category-id", opt.categoryId); }
    sec.append(...(opt.title === false ? [note, g] : [h, note, g]));
    target.append(sec);
    return sec;
  }

  window.NexusComments = { mount };
  if (me && me.dataset.manual === undefined) {
    const place = () => {
      let host = document.querySelector("main");
      if (!host) {  // main の無いページは、フッターの前（無ければ末尾）に置き場所を作る
        host = document.createElement("div");
        host.style.cssText = "max-width:960px;margin:0 auto;padding:0 16px";
        const foot = document.getElementById("footer") || document.querySelector("footer");
        foot ? foot.before(host) : document.body.append(host);
      }
      mount(host);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place);
    else place();
  }
})();
