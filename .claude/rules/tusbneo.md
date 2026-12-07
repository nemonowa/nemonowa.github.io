---
paths:
  - "source/page/tusbneo/**"
  - "_layouts/tusbneo.html"
  - "_data/tusbneo_nav.yml"
---

# TUSB NEO 攻略wiki

- ページは `.md`（`layout: tusbneo`、頭書きは `title`・`description`）。手順はスキル `tusbneo-wiki`。
- 多くのページと `search_index.js` は生成元（`build_wiki.py`、このリポジトリの外）から作る。大きく直す時は生成元も直さないと次の生成で戻る。
- 色・§k は共通の `mctext.css`・`mctext.js`。`wiki.css`・`wiki.js` に色を足さない。
- 左のメニューは `_data/tusbneo_nav.yml`。ページを足したらここにも足す。
- 数値（HP・座標・個数）は、利用者のワールドを直接開かず、写しか生成元のデータから取る。
