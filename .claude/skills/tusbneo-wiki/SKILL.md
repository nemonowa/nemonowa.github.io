---
name: tusbneo-wiki
description: nemonowa.github.io の TUSB NEO 攻略wiki（source/page/tusbneo）のページを足す・直す時に使う。エリア・攻略対象の島の解説（敵・報酬・仕掛け）・モブ図鑑・アイテム図鑑・フレーム図鑑・地図・左のメニュー。「攻略wiki」「TUSB NEO」「図鑑」「エリア」「島の解説」「トロッコスポナー」が出たら使う。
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
- 配布用のフォルダ（`[MC-world] TUSB NEO …`）は読むだけで使う。道具はどれもワールドへ書かない。
- `source/tool/tusbneo_ehp.py` は `.html` だけを見る。ページを `.md` に移した後は何もしない（今の表はもう実効HP の形）。

## 島の解説（攻略対象の102か所）
| ファイル | 中身 | 直し方 |
|---|---|---|
| `_data/tusbneo_islands.yml` | 名前・座標・短い説明・`note` | 手で直す |
| `_data/tusbneo_island_notes.yml` | `c` コンセプト、`g` 仕掛けと手がかり | 手で直す |
| `_data/tusbneo_island_data.yml` | 敵・宝箱・村人の一覧 | `island_details.py` が作る |
| `mobs.md` の `data-n` の行 | 図鑑に無かった敵 | `mob_rows.py` が足す |
| `_includes/tusbneo_islands.html`・`tusbneo_mob.html` | カードと敵の名前の並び | 手で直す |

道具は nexus.neo の `neo/admin/asset_gen/structure/skyblock/` にある。順番は `mob_rows.py` → `island_details.py`（後の方が図鑑の行の id を使う）。
```
python mob_rows.py <ワールド> <このリポジトリ> <build_wiki.py のフォルダ>
python island_details.py <ワールド> <このリポジトリ>
```
- 島の説明・解説・敵を直したら、`ruby -Eutf-8:utf-8 source/tool/tusbneo_island_search.rb` で検索の説明も作り直す。
- 3D の窓の「解説」は、カードの `.isli` を写して出す。カードだけ直せば両方に出る。

### ワールドの読み取りで間違えやすい所
- **トロッコスポナー**：見えない防具立ての `Passengers` に `spawner_minecart` が載っている。置き場所はチャンクの `entities`。置いたスポナーだけを数えると大きく外れる（海賊船島は9、実際は92）。
- **数えないスポナー**：`SpawnCount` か `RequiredPlayerRange` が0の物は飾り。
- **中身の読み方**：`SpawnPotentials` が複数ならその中のどれか1つ、`Passengers` は一緒に出る、中にまたスポナーがあればその敵が後から出してくる。
- **部品の名前**：`Grumm`・`ﾗﾝﾀﾞﾑﾑｰﾊﾞｰ`・`ﾅﾋﾞｹﾞｰﾄ` などは動きを作る部品で、敵ではない（`island_details.py` の `PARTS`）。
- **体力**：`Health` は最大体力を超えない。`max_health` の指定が無ければ種類ごとの既定値が上限になる（魔剣ルグノスは `Health` 800 で実際は36）。スライム系の既定は (`Size`＋1) の2乗。島の解説の数字は体力と金のハートの合計で、図鑑の「実効HP」とは別の値。
- **効果**：出た直後の30秒以内に切れる耐性は、強さの計算に入れない（入れると無敵になる）。
- **エンチャント**：`tusbneo:<名前>_<数>` は、その数がレベル。
- **仕掛けで出る敵**：コマンドブロックの `summon` の中。名前が `§` で分かれていると文字の検索に掛からないので、装飾を外してから探す。`5l…` で始まる名前は `§` の書き落とし。
- **切り替わる島**：時計島のように写しを貼り替える島は、写しの置き場所（オーバーワールドの x・z が4000の辺り）と、貼り替えるコマンドの条件（`#ConquerPctInt` は攻略率）を見ると順番が分かる。コマンドの先はデータパックの `system/chunkload/` にあることが多い。
- **制作メモ**：`TUSBNEO/docs/制作メモ/#場所` に仕掛けの意図が書いてある島がある。
- フォルダ名に `[ ]` が入るので、Python の `glob` は `glob.escape` を通す。

## 確かめ
スキル `site-build` で作り、ページ・左のメニュー・検索・暗い/明るい表示・スマホの幅を見る。図鑑へのリンク（`mobs.html#m…`・`items.html#i…`）は、行の id と突き合わせて切れが無いことを数で確かめる。
