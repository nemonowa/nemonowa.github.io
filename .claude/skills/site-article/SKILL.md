---
name: site-article
description: nemonowa.github.io に記事を足す・直す時に使う。source/page の Markdown 記事（layout: article）の頭書き、マイクラの色の付け方（mc-*・§・題と副題）、画像の置き場、入口（nexus.html）の作り直しまで。「記事」「ブログ」「マップ分析」「サイトに載せる」が出たら使う。
---

# 記事を足す・直す

文は ja-article スキルの決まりで書く。

## 1. ファイル
- `source/page/<題>【タグ1】【タグ2】.md`。入口では【】の外が題、【】の中がタグになる。
- 一覧の画像は同じ名前の `.png`／`.jpg`／`.gif` を `source/page/` に。本文の画像は `source/asset/webp/<名前>.webp`（ほかの形式は `source/asset/<拡張子>/`）。

## 2. 頭書き
```yaml
---
layout: article
title: "検索・タブに出る題"
heading: "ページの h1（省くと title）"
color: "#E5C44C"            # 題と見出しの色（下の「色」）
subtitle: "§8= §6語§8の§b語§8 ="   # 題の下の一行。§ の書式
description: "120字前後の要約"
keywords: "語,語,語"
og_title: "…"               # 省くと title
og_description: "…"
image: https://nemonowa.github.io/source/asset/...  # og:image は絶対 URL
crumb: "NEXUS ／ 記録 ／ 分類"
date: 2026-12-08
author: nemo
tags: ["…", "…"]
css: article               # source/page/article/<css>.css（既定 article。マップ分析は mapan）
extra_css: …               # 足す CSS（任意）
js: …                      # source/page/article/<js>.js（任意）
ld: >-
  {"@context":"https://schema.org", …}   # 構造化データ（任意）
---
{% raw %}
本文
{% endraw %}
```
- 本文に `{{` や `{%` が出る（コマンド・JSON など）時は、本文全体を `{% raw %}` で囲む。
- HTML の箱の中で Markdown を使う時は `<div class="note" markdown="1">`。class や id は kramdown の `{:.note}`・`{#id}`。

## 3. 色（マイクラの色）
- 書き方：`<span class="mc-gold">語</span>`、または `<span class="mc">§6語§r</span>`。太字などは `mc-bold`・`§l`、§k は `mc-obfuscated`・`§k`。
- 題（h1）は `color` の色で太字・下線、副題は `= … =` を `§8`（濃い灰色）で囲み、要の語だけ色を付ける。閉じる ` =` の前にも `§8` を置く。参考：NeoFunctions の `changed_dimension/dimension/*.mcfunction`（次元に入った時の題）。
- h2・h3 は `color` の色。助詞・記号は自動で灰色になる。
- 本文の語の色の意味（wiki のアイテムの説明と同じ）：

| 色 | § | 使う所 |
|---|---|---|
| gold | §6 | 物の名前・要の数値 |
| aqua | §b | 仕組み・道具・コマンド |
| green | §a | よい結果・成功・おすすめ |
| red | §c | 失敗・危険・注意 |
| yellow | §e | 知らせ・条件 |
| light_purple | §d | 特別な物・飾り |
| gray / dark_gray | §7 / §8 | 補足・つなぎ |

- 1段落に色は数語まで。全部に付けると読めない。
- 記事の CSS に色を書かない。箱（注意・ヒント）の色も `var(--mc-red)` などを使う。

## 4. 仕上げ
1. `python source/tool/build_portal.py`（入口の一覧を作り直す。日付は git に最初に入った日）。
2. スキル `site-build` で作って、暗い表示と明るい表示の両方を見る。
3. `CHANGELOG.md` の「未公開」に1行。
