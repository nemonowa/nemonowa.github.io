---
name: tusbneo-wiki
description: nemonowa.github.io の TUSB NEO 攻略wiki（source/page/tusbneo）のページを足す・直す時に使う。エリア・モブ図鑑・アイテム図鑑・フレーム図鑑・地図・左のメニュー。「攻略wiki」「TUSB NEO」「図鑑」「エリア」が出たら使う。
---

# TUSB NEO 攻略wiki

## 作り
- ページ：`source/page/tusbneo/<名前>.md`。頭書きは `layout: tusbneo`・`title`・`description`。
- 型：`_layouts/tusbneo.html`（ヘッダー・左のメニュー・検索・編集ボタン・コメント欄）。
- 左のメニュー：`_data/tusbneo_nav.yml`。
- 検索：`search_index.js`（`{t:題, u:URL, d:説明}` の並び）。
- 見た目：`wiki.css`・`wiki.js`、地図は `map.js`。色と §k はサイト共通の `mctext.*`。
- 生成元：`Anatomische Tabellen/TUSB NEO 攻略wiki/_生成スクリプト/build_wiki.py`（このリポジトリの外）。図鑑や表は生成元で直す。

## ページの書き方
- 頭は `<div class="crumb"><a href="index.html">トップ</a> &gt; 題</div>`、続けて `# 題` と `<div class="box">要約</div>`。
- アイテムの名前・説明はゲームの中と同じ色（`mc-*` か `§`）。
- 座標は地図へのリンクにする（既存のページの書き方に合わせる）。
- 手で足したページは `tusbneo_nav.yml` と `search_index.js` に足す。

## 数値の取り方
- HP・防御・個数などはワールドのデータから。利用者のワールド（`.minecraft/saves/...`）は開かず、写しで読む。
- モブの表を直したら `python source/tool/tusbneo_ehp.py`。

## 確かめ
スキル `site-build` で作り、ページ・左のメニュー・検索・暗い/明るい表示を見る。
