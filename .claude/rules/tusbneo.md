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
- 攻略対象の島は `_data/tusbneo_islands.yml`（次元ごと。id・名前・座標・説明・スポナーと宝箱の数）。左のメニューの入れ子と各エリアのページのカード（`_includes/tusbneo_islands.html`）がここから出る。画像は `source/page/tusbneo/island/<id>.webp`。
- 島の画像を押すと開く 3D の窓は `island3d.js`。データ `island/v/<id>.bin` は nexus.neo の `neo/admin/asset_gen/structure/skyblock/export_site_3d.py` が切り抜きの .bp から作る（手で直さない）。
- 数値（HP・座標・個数）は、利用者のワールドを直接開かず、写しか生成元のデータから取る。
