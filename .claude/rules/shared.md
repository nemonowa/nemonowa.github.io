---
paths:
  - "mctext.css"
  - "mctext.js"
  - "frame.js"
  - "scripts.js"
  - "styles.css"
  - "header.html"
  - "footer.html"
  - "comments.js"
  - "_layouts/**"
---

# サイト共通のファイル

全部のページに効く。直したら、記事・wiki・メインのページを1つずつ、暗い表示と明るい表示の両方で見る（スキル `site-build`）。

- `mctext.css`：`--mc-*` の色。暗い表示がマイクラの色、明るい表示（`.mc-auto`・`.wk`・`data-theme=light`）は読める濃さに替える。色を足す時は両方に足す。
- `mctext.js`：`.mc` の `§` の変換 → `.mc-heads` の見出しの助詞・記号を灰色に → §k の動き、の順。 `data-tip="名前&#10;説明"` の要素にマイクラ風のツールチップを出す（§ が使える。標準の title とは併用しない）。二重に読まれても1回だけ動く（`window.__mctext`）。
- `frame.js`・`scripts.js` の頭で `/mctext.css`・`/mctext.js` を差し込んでいる。消さない。
- ブラウザは古い CSS・JS を覚えているので、確かめる時は再読み込みを強める。
