---
layout: tusbneo
title: "ジ・エンド：装置37（summon・clone）"
description: "ジ・エンド：装置37（summon・clone）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ジ・エンド：装置37（summon・clone）</div>

# ジ・エンド：装置37（summon・clone）

チェーン 5 本・コマンド 16 個。

<ul class="toc"><li><a href="#c1966">execute・say</a></li><li><a href="#c1967">「〔ワープクリスタル【%1$s】が開通した！〕」</a></li><li><a href="#c1968">「ワープクリスタル【エンド 大階段】が開通した」</a></li><li><a href="#c1969">「ワープクリスタル【エンド 植物庭園】が開通し」</a></li><li><a href="#c1965">summon・clone</a></li></ul>

<h2 id="c1966">execute・say</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (119, 37, -2)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>8個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g36.html#c1965">summon・clone</a> <small>(118,38,-2)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 107 49 -1 detect ~ 255 ~ minecraft:air 0 /execute @p[rm=0] 107 49 -1 detect ~2 255 ~2 minecraft:air 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:barrier 0 replace minecraft:air 0</code></td></tr><tr><td>2</td><td></td><td><code>/execute @p[rm=0] -702 66 26 detect ~ 255 ~ minecraft:air 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:barrier 0 replace minecraft:air 0</code></td></tr><tr><td>3</td><td></td><td><code>/execute @p[rm=0] -1186 69 8 detect ~ 255 ~ minecraft:air 0 /execute @p[rm=0] -1186 69 8 detect ~2 255 ~2 minecraft:air 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:barrier 0 replace minecraft:air 0</code></td></tr><tr><td>4</td><td></td><td><code>/say ワープクリスタル【エンド全て】を閉じました。</code></td></tr><tr><td>5</td><td></td><td><code>/execute @p[rm=0] -673 66 12 detect ~ 255 ~ minecraft:air 0 /clone 117 38 -2 117 38 -2 ~ ~ ~ filtered normal minecraft:standing_sign</code></td></tr><tr><td>6</td><td></td><td><code>/execute @p[rm=0] -1155 148 12 detect ~ 255 ~ minecraft:air 0 /clone 117 38 -2 117 38 -2 ~ ~ ~ filtered normal minecraft:standing_sign</code></td></tr><tr><td>7</td><td></td><td><code>/execute @p[rm=0] -1416 114 9 detect ~ 255 ~ minecraft:air 0 /clone 117 38 -2 117 38 -2 ~ ~ ~ filtered normal minecraft:standing_sign</code></td></tr><tr><td>8</td><td></td><td><code>/say ワープクリスタル開通看板【エンド全て】を再設置しました。</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（107 49 -1）で、~ 255 ~がairなら：最寄りのプレイヤー（0m以上離れた）の位置（107 49 -1）で、~2 255 ~2がairなら：~ ~ ~〜~2 ~3 ~2をbarrierで埋める（airだけ）</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-702 66 26）で、~ 255 ~がairなら：~ ~ ~〜~2 ~3 ~2をbarrierで埋める（airだけ）</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1186 69 8）で、~ 255 ~がairなら：最寄りのプレイヤー（0m以上離れた）の位置（-1186 69 8）で、~2 255 ~2がairなら：~ ~ ~〜~2 ~3 ~2をbarrierで埋める（airだけ）</li><li>チャットに「ワープクリスタル【エンド全て】を閉じました。」</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-673 66 12）で、~ 255 ~がairなら：117 38 -2〜117 38 -2を~ ~ ~へ写す</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1155 148 12）で、~ 255 ~がairなら：117 38 -2〜117 38 -2を~ ~ ~へ写す</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1416 114 9）で、~ 255 ~がairなら：117 38 -2〜117 38 -2を~ ~ ~へ写す</li><li>チャットに「ワープクリスタル開通看板【エンド全て】を再設置しました。」</li></ol>

<h2 id="c1967">「〔ワープクリスタル【%1$s】が開通した！〕」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (118, 37, 0)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s2.html#c1927">execute</a> <small>(-1416,111,9)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1186 69 8 detect ~ ~ ~ minecraft:barrier 0 /execute @p[rm=0] -1186 69 8 detect ~2 ~ ~2 minecraft:barrier 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:air 0 replace minecraft:barrier 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;translate&quot;:&quot;ワープクリスタル【%1$s】が開通した！&quot;,&quot;color&quot;:&quot;aqua&quot;,&quot;with&quot;:[{&quot;text&quot;:&quot;THE UNUSUAL SKYBLOCK&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1186 69 8）で、~ ~ ~がbarrierなら：最寄りのプレイヤー（0m以上離れた）の位置（-1186 69 8）で、~2 ~ ~2がbarrierなら：~ ~ ~〜~2 ~3 ~2をairで埋める（barrierだけ）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「〔ワープクリスタル【%1$s】が開通した！〕」と表示<div class="mcpv"><span class="mc-aqua">〔ワープクリスタル【%1$s】が開通した！〕</span></div></li></ol>

<h2 id="c1968">「ワープクリスタル【エンド 大階段】が開通した」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (118, 37, 1)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s2.html#c1964">execute</a> <small>(-1155,145,12)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -702 66 26 detect ~ ~ ~ minecraft:barrier 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:air 0 replace minecraft:barrier 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【エンド 大階段】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-702 66 26）で、~ ~ ~がbarrierなら：~ ~ ~〜~2 ~3 ~2をairで埋める（barrierだけ）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「ワープクリスタル【エンド 大階段】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【エンド 大階段】が開通した。</span></div></li></ol>

<h2 id="c1969">「ワープクリスタル【エンド 植物庭園】が開通し」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (118, 37, 2)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s2.html#c1925">execute</a> <small>(-673,63,12)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 107 49 -1 detect ~ ~ ~ minecraft:barrier 0 /execute @p[rm=0] 107 49 -1 detect ~2 ~ ~2 minecraft:barrier 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:air 0 replace minecraft:barrier 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【エンド 植物庭園】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（107 49 -1）で、~ ~ ~がbarrierなら：最寄りのプレイヤー（0m以上離れた）の位置（107 49 -1）で、~2 ~ ~2がbarrierなら：~ ~ ~〜~2 ~3 ~2をairで埋める（barrierだけ）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「ワープクリスタル【エンド 植物庭園】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【エンド 植物庭園】が開通した。</span></div></li></ol>

<h2 id="c1965">summon・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (118, 38, -2)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g36.html#c1966">execute・say</a> <small>(119,37,-2)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon XPOrb ~ ~ ~ {Passengers:[{id:Arrow,xTile:107,yTile:49,zTile:-1,life:1200s},{id:Arrow,xTile:107,yTile:49,zTile:1,life:1200s},{id:Arrow,xTile:-702,yTile:66,zTile:26,life:1200s},{id:Arrow,xTile:-1186,yTile:69,zTile:8,life:1200s},{id:Arrow,xTile:-1184,yTile:69,zTile:8,life:1200s},{id:Arrow,xTile:-673,yTile:66,zTile:12,life:1200s},{id:Arrow,xTile:-1155,yTile:148,zTile:12,life:1200s},{id:Arrow,xTile:-1416,yTile:114,zTile:9,life:1200s}],Age:6000s}</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~1 ~ ~ ~1 ~ ~ ~1 ~ ~ filtered force minecraft:command_block 5</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>XPOrbを~ ~ ~に出す</li><li>~1 ~ ~〜~1 ~ ~を~1 ~ ~へ写す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
