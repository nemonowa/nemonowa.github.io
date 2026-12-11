---
paths:
  - "source/page/tusbneo/**"
  - "_layouts/tusbneo.html"
  - "_data/tusbneo_*.yml"
  - "_includes/tusbneo_*.html"
---

# TUSB NEO 攻略wiki

- ページは `.md`（`layout: tusbneo`、頭書きは `title`・`description`）。手順はスキル `tusbneo-wiki`。
- 多くのページと `search_index.js` は生成元（`build_wiki.py`、このリポジトリの外）から作る。大きく直す時は生成元も直さないと次の生成で戻る。
- 色・§k は共通の `mctext.css`・`mctext.js`。`wiki.css`・`wiki.js` に色を足さない。窓・札・ボタンも `.wk` の変数（`--input`・`--panel2`・`--border`・`--text`・`--dim`・`--btn` など）で塗る。半透明でない下地は `--input`。
- 左のメニューは `_data/tusbneo_nav.yml`。ページを足したらここにも足す。
- 攻略対象の島は `_data/tusbneo_islands.yml`（次元ごと。id・名前・座標・説明）。左のメニューの入れ子と各エリアのページのカード（`_includes/tusbneo_islands.html`）がここから出る。画像は `source/page/tusbneo/island/<id>.webp`。
- 島の画像を押すと開く 3D の窓は `island3d.js`。データ `island/v/<id>.bin` は nexus.neo の `neo/admin/asset_gen/structure/skyblock/export_site_3d.py` が切り抜きの .bp から作る（手で直さない）。
- 島の解説は2つに分かれる。コンセプトと仕掛けの文は `_data/tusbneo_island_notes.yml`（手で書く。推定には（推定）と付ける）。敵と宝箱の一覧は `_data/tusbneo_island_data.yml`（nexus.neo の `neo/admin/asset_gen/structure/skyblock/island_details.py` がワールドから作る。手で直さない）。敵とアイテムの名前は、図鑑の行から色つきのまま取る。手順と読み取りの落とし穴はスキル `tusbneo-wiki` の「島の解説」。
- `mobs.md` の `data-n` の付いた行は、同じ場所の `mob_rows.py` がワールドから足した敵（`build_wiki.py` には入っていない）。図鑑を作り直した時は `mob_rows.py` → `island_details.py` の順に流す。
- 数値（HP・座標・個数）は、利用者のワールドを直接開かず、写しか生成元のデータから取る。
