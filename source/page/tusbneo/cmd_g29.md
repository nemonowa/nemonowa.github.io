---
layout: tusbneo
title: "ネザー：装置30（execute・say）"
description: "ネザー：装置30（execute・say）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置30（execute・say）</div>

# ネザー：装置30（execute・say）

チェーン 9 本・コマンド 23 個。

<ul class="toc"><li><a href="#c1922">setblock</a></li><li><a href="#c1738">「ワープクリスタル【ネザー 煉獄】が開通した。」</a></li><li><a href="#c1737">「ワープクリスタル【煉獄 恐れ断ち切る地】が開」</a></li><li><a href="#c1736">「ワープクリスタル【煉獄 迷い断ち切る地】が開」</a></li><li><a href="#c1735">execute・say</a></li><li><a href="#c1920">fill・say</a></li><li><a href="#c1919">execute・clone</a></li><li><a href="#c1921">summon・clone</a></li><li><a href="#c1923">setblock</a></li></ul>

<h2 id="c1922">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (0, 1, -28)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock -234 3 -24 minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-234 3 -24にairを置く</li></ol>

<h2 id="c1738">「ワープクリスタル【ネザー 煉獄】が開通した。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-5, 1, -19)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s5.html#c1731">execute</a> <small>(-101,113,-343)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 12 15 -76 detect ~ ~ ~ minecraft:barrier 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:air 0 replace minecraft:barrier 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【ネザー 煉獄】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（12 15 -76）で、~ ~ ~がbarrierなら：~ ~ ~〜~2 ~3 ~2をairで埋める（barrierだけ）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「ワープクリスタル【ネザー 煉獄】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【ネザー 煉獄】が開通した。</span></div></li></ol>

<h2 id="c1737">「ワープクリスタル【煉獄 恐れ断ち切る地】が開」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-4, 1, -19)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s5.html#c1904">execute</a> <small>(-1858,75,-58)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1948 118 -55 detect ~ ~ ~ minecraft:barrier 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:air 0 replace minecraft:barrier 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【煉獄 恐れ断ち切る地】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1948 118 -55）で、~ ~ ~がbarrierなら：~ ~ ~〜~2 ~3 ~2をairで埋める（barrierだけ）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「ワープクリスタル【煉獄 恐れ断ち切る地】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【煉獄 恐れ断ち切る地】が開通した。</span></div></li></ol>

<h2 id="c1736">「ワープクリスタル【煉獄 迷い断ち切る地】が開」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-3, 1, -19)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s5.html#c1918">execute</a> <small>(-1937,119,-32)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1948 123 -55 detect ~ ~ ~ minecraft:barrier 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:air 0 replace minecraft:barrier 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【煉獄 迷い断ち切る地】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1948 123 -55）で、~ ~ ~がbarrierなら：~ ~ ~〜~2 ~3 ~2をairで埋める（barrierだけ）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「ワープクリスタル【煉獄 迷い断ち切る地】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【煉獄 迷い断ち切る地】が開通した。</span></div></li></ol>

<h2 id="c1735">execute・say</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-1, 1, -19)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>8個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g29.html#c1921">summon・clone</a> <small>(0,1,-18)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 12 15 -76 detect ~ 255 ~ minecraft:air 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:barrier 0 replace minecraft:air 0</code></td></tr><tr><td>2</td><td></td><td><code>/execute @p[rm=0] -1948 123 -55 detect ~ 255 ~ minecraft:bedrock 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:barrier 0 replace minecraft:air 0</code></td></tr><tr><td>3</td><td></td><td><code>/execute @p[rm=0] -1948 118 -55 detect ~ 255 ~ minecraft:bedrock 0 /fill ~ ~ ~ ~2 ~3 ~2 minecraft:barrier 0 replace minecraft:air 0</code></td></tr><tr><td>4</td><td></td><td><code>/say ワープクリスタル【ネザー全て】を閉じました。</code></td></tr><tr><td>5</td><td></td><td><code>/execute @p[rm=0] -101 116 -343 detect ~ 255 ~ minecraft:air 0 /clone 0 2 -22 0 2 -22 ~ ~ ~ filtered normal minecraft:standing_sign</code></td></tr><tr><td>6</td><td></td><td><code>/execute @p[rm=0] -1858 78 -58 detect ~ 255 ~ minecraft:bedrock 0 /clone 0 2 -21 0 2 -21 ~ ~ ~ filtered normal minecraft:standing_sign</code></td></tr><tr><td>7</td><td></td><td><code>/execute @p[rm=0] -1937 120 -34 detect ~ 255 ~ minecraft:bedrock 0 /clone 0 2 -20 0 2 -20 ~ ~ ~ filtered normal minecraft:standing_sign</code></td></tr><tr><td>8</td><td></td><td><code>/say ワープクリスタル開通看板【ネザー全て】を再設置しました。</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（12 15 -76）で、~ 255 ~がairなら：~ ~ ~〜~2 ~3 ~2をbarrierで埋める（airだけ）</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1948 123 -55）で、~ 255 ~がbedrockなら：~ ~ ~〜~2 ~3 ~2をbarrierで埋める（airだけ）</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1948 118 -55）で、~ 255 ~がbedrockなら：~ ~ ~〜~2 ~3 ~2をbarrierで埋める（airだけ）</li><li>チャットに「ワープクリスタル【ネザー全て】を閉じました。」</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-101 116 -343）で、~ 255 ~がairなら：0 2 -22〜0 2 -22を~ ~ ~へ写す</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1858 78 -58）で、~ 255 ~がbedrockなら：0 2 -21〜0 2 -21を~ ~ ~へ写す</li><li>最寄りのプレイヤー（0m以上離れた）の位置（-1937 120 -34）で、~ 255 ~がbedrockなら：0 2 -20〜0 2 -20を~ ~ ~へ写す</li><li>チャットに「ワープクリスタル開通看板【ネザー全て】を再設置しました。」</li></ol>

<h2 id="c1920">fill・say</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (3, 1, -19)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -5 29 -34 5 35 -24 minecraft:air</code></td></tr><tr><td>2</td><td></td><td><code>/say 煉獄祭壇を撤去しました。</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-5 29 -34〜5 35 -24をairで埋める</li><li>チャットに「煉獄祭壇を撤去しました。」</li></ol>

<h2 id="c1919">execute・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (5, 1, -19)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -5 1 -34 detect ~ 255 ~ minecraft:air 0 /execute @p[rm=0] -5 1 -34 detect ~10 255 ~ minecraft:air 0 /execute @p[rm=0] -5 1 -34 detect ~ 255 ~10 minecraft:air 0 /execute @p[rm=0] -5 1 -34 detect ~10 255 ~10 minecraft:air 0 /fill -5 1 -34 5 7 -24 minecraft:air 0 replace minecraft:bedrock 0</code></td></tr><tr><td>2</td><td></td><td><code>/clone -5 1 -34 5 7 -24 -5 29 -34 masked</code></td></tr><tr><td>3</td><td></td><td><code>/fill -5 1 -34 5 7 -24 minecraft:bedrock 0 replace minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-5 1 -34）で、~ 255 ~がairなら：最寄りのプレイヤー（0m以上離れた）の位置（-5 1 -34）で、~10 255 ~がairなら：最寄りのプレイヤー（0m以上離れた）の位置（-5 1 -34）で、~ 255 ~10がairなら：最寄りのプレイヤー（0m以上離れた）の位置（-5 1 -34）で、~10 255 ~10がairなら：-5 1 -34〜5 7 -24をairで埋める（bedrockだけ）</li><li>-5 1 -34〜5 7 -24を-5 29 -34へ写す</li><li>-5 1 -34〜5 7 -24をbedrockで埋める（airだけ）</li></ol>

<h2 id="c1921">summon・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (0, 1, -18)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g29.html#c1735">execute・say</a> <small>(-1,1,-19)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon XPOrb ~ ~ ~ {Passengers:[{id:Arrow,xTile:12,yTile:15,zTile:-76,life:1200s},{id:Arrow,xTile:-1948,yTile:118,zTile:-55,life:1200s},{id:Arrow,xTile:-101,yTile:116,zTile:-343,life:1200s},{id:Arrow,xTile:-1858,yTile:78,zTile:-58,life:1200s},{id:Arrow,xTile:-1937,yTile:120,zTile:-34,life:1200s}],Age:6000s}</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~ ~ ~-1 ~ ~ ~-1 ~ ~ ~-1 filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>XPOrbを~ ~ ~に出す</li><li>~ ~ ~-1〜~ ~ ~-1を~ ~ ~-1へ写す</li></ol>

<h2 id="c1923">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (0, 3, -29)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~ ~ minecraft:end_portal_frame</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~ ~にend_portal_frameを置く</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
