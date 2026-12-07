---
paths:
  - "source/page/*.md"
  - "source/page/*.html"
  - "source/page/article/**"
  - "_layouts/article.html"
---

# 記事（source/page 直下）

- 新しい記事は `.md`（`layout: article`）で書く。手順と頭書きの欄はスキル `site-article`。
- 色は `mc-*` の class か、`class="mc"` の中の `§` で付ける。記事の CSS に色を足さない。
- 見出し（h2・h3）の色は `color`（頭書き）から自動で付く。助詞と記号は自動で灰色になるので、手で span を入れない。
- HTML のままの記事（設計解析 3本・nemo・nowa・アップデート履歴・ツール・アニメーション・AI 比較）は、JS で中身を描くので Markdown へ移さない。
- 記事を足した・題を変えた時は `python source/tool/build_portal.py` で `nexus.html` を作り直す。
- 画像は `source/asset/webp/` に webp で置く。一覧用の画像だけは記事と同じ名前で `source/page/` に置く。
