---
layout: tusbneo
title: "悪夢世界 (DevilWorld)：装置25（clone）"
description: "悪夢世界 (DevilWorld)：装置25（clone）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 悪夢世界 (DevilWorld)：装置25（clone）</div>

# 悪夢世界 (DevilWorld)：装置25（clone）

チェーン 8 本・コマンド 25 個。

<ul class="toc"><li><a href="#c1420">clone・blockdata</a></li><li><a href="#c1422">clone・blockdata</a></li><li><a href="#c1421">clone・blockdata</a></li><li><a href="#c1426">clone</a></li><li><a href="#c1419">clone</a></li><li><a href="#c1425">gamerule</a></li><li><a href="#c1427">gamerule</a></li><li><a href="#c1423">playsound</a></li></ul>

<h2 id="c1420">clone・blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1933, 180, -2084)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblock -114 185 -38 minecraft:command_block</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone -113 186 -39 -113 186 -37 -115 182 -36 filtered normal minecraft:flower_pot</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/blockdata -115 182 -36 {Item:&quot;&quot;}</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/blockdata -115 182 -34 {Item:&quot;&quot;}</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/testforblocks -115 185 -36 -113 190 -36 -1923 3 -87</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/clone -115 185 -37 -113 190 -39 -115 185 -38 masked move</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-114 185 -38がcommand_blockか調べる</li><li><b>（前が成功した時だけ）</b>-113 186 -39〜-113 186 -37を-115 182 -36へ写す</li><li><b>（前が成功した時だけ）</b>-115 182 -36のブロックのデータを {Item:&quot;&quot;} にする</li><li><b>（前が成功した時だけ）</b>-115 182 -34のブロックのデータを {Item:&quot;&quot;} にする</li><li><b>（前が成功した時だけ）</b>-115 185 -36〜-113 190 -36が-1923 3 -87と同じか調べる</li><li><b>（前が成功した時だけ）</b>-115 185 -37〜-113 190 -39を-115 185 -38へ写す</li></ol>

<h2 id="c1422">clone・blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1933, 180, -2083)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblock -114 185 -39 minecraft:command_block</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone -113 186 -40 -113 186 -38 -115 182 -36 filtered normal minecraft:flower_pot</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/blockdata -115 182 -36 {Item:&quot;&quot;}</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/blockdata -115 182 -34 {Item:&quot;&quot;}</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/testforblocks -115 185 -37 -113 190 -37 -1923 3 -87</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/clone -115 185 -38 -113 190 -40 -115 185 -39 masked move</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-114 185 -39がcommand_blockか調べる</li><li><b>（前が成功した時だけ）</b>-113 186 -40〜-113 186 -38を-115 182 -36へ写す</li><li><b>（前が成功した時だけ）</b>-115 182 -36のブロックのデータを {Item:&quot;&quot;} にする</li><li><b>（前が成功した時だけ）</b>-115 182 -34のブロックのデータを {Item:&quot;&quot;} にする</li><li><b>（前が成功した時だけ）</b>-115 185 -37〜-113 190 -37が-1923 3 -87と同じか調べる</li><li><b>（前が成功した時だけ）</b>-115 185 -38〜-113 190 -40を-115 185 -39へ写す</li></ol>

<h2 id="c1421">clone・blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1933, 180, -2082)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblock -114 185 -40 minecraft:command_block</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone -113 186 -41 -113 186 -39 -115 182 -36 filtered normal minecraft:flower_pot</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/blockdata -115 182 -36 {Item:&quot;&quot;}</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/blockdata -115 182 -34 {Item:&quot;&quot;}</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/testforblocks -115 185 -38 -113 190 -38 -1923 3 -87</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/clone -115 185 -39 -113 190 -41 -115 185 -40 masked move</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-114 185 -40がcommand_blockか調べる</li><li><b>（前が成功した時だけ）</b>-113 186 -41〜-113 186 -39を-115 182 -36へ写す</li><li><b>（前が成功した時だけ）</b>-115 182 -36のブロックのデータを {Item:&quot;&quot;} にする</li><li><b>（前が成功した時だけ）</b>-115 182 -34のブロックのデータを {Item:&quot;&quot;} にする</li><li><b>（前が成功した時だけ）</b>-115 185 -38〜-113 190 -38が-1923 3 -87と同じか調べる</li><li><b>（前が成功した時だけ）</b>-115 185 -39〜-113 190 -41を-115 185 -40へ写す</li></ol>

<h2 id="c1426">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1939, 181, -2084)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone -115 185 -38 -113 190 -36 -115 185 -41 replace move</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-115 185 -38〜-113 190 -36を-115 185 -41へ写す</li></ol>

<h2 id="c1419">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1935, 182, -2084)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g24.html#c1425">gamerule</a> <small>(1938,182,-2084)</small><br><a href="cmd_g24.html#c1427">gamerule</a> <small>(1938,182,-2082)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~3 ~ ~ ~3 ~ ~ ~3 ~ ~ filtered force minecraft:command_block</code></td></tr><tr><td>2</td><td></td><td><code>/clone -115 180 -36 -115 180 -34 -115 180 -36 filtered force minecraft:command_block 5</code></td></tr><tr><td>3</td><td></td><td><code>/clone ~3 ~ ~ ~3 ~ ~ ~3 ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~3 ~ ~〜~3 ~ ~を~3 ~ ~へ写す</li><li>-115 180 -36〜-115 180 -34を-115 180 -36へ写す</li><li>~3 ~ ~〜~3 ~ ~を~3 ~ ~へ写す</li></ol>

<h2 id="c1425">gamerule</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1938, 182, -2084)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g24.html#c1419">clone</a> <small>(1935,182,-2084)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g24.html#c1427">gamerule</a> <small>(1938,182,-2082)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/gamerule doTileDrops false</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ゲームルール doTileDrops を false に</li></ol>

<h2 id="c1427">gamerule</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1938, 182, -2082)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g24.html#c1419">clone</a> <small>(1935,182,-2084)</small><br><a href="cmd_g24.html#c1425">gamerule</a> <small>(1938,182,-2084)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/gamerule doTileDrops true</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ゲームルール doTileDrops を true に</li></ol>

<h2 id="c1423">playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1934, 185, -2088)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound minecraft:entity.minecart.riding master @a[r=16] ~ ~ ~ 1 0.8</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 minecraft:entity.minecart.riding を鳴らす</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
