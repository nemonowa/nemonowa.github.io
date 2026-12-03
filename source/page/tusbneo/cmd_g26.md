---
layout: tusbneo
title: "ネザー：装置27（execute・fill）"
description: "ネザー：装置27（execute・fill）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置27（execute・fill）</div>

# ネザー：装置27（execute・fill）

チェーン 9 本・コマンド 24 個。

<ul class="toc"><li><a href="#c1817">testforblock・fill</a></li><li><a href="#c1820">testforblock・fill</a></li><li><a href="#c1819">clone・execute</a></li><li><a href="#c1821">execute・fill</a></li><li><a href="#c1818">fill</a></li><li><a href="#c1814">execute・fill</a></li><li><a href="#c1825">fill</a></li><li><a href="#c1826">fill</a></li><li><a href="#c1827">fill</a></li></ul>

<h2 id="c1817">testforblock・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-276, 9, 1209)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/testforblock ~ 155 1211 minecraft:tripwire_hook 4</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/fill ~ ~ ~2 ~ ~ ~2 minecraft:bedrock 0 replace minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ 155 1211がtripwire_hookか調べる</li><li><b>（前が成功した時だけ）</b>~ ~ ~2〜~ ~ ~2をbedrockで埋める（redstone_blockだけ）</li></ol>

<h2 id="c1820">testforblock・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-271, 9, 1209)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/testforblock ~ 155 1211 minecraft:tripwire_hook 4</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/fill ~ ~ ~2 ~ ~ ~2 minecraft:bedrock 0 replace minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ 155 1211がtripwire_hookか調べる</li><li><b>（前が成功した時だけ）</b>~ ~ ~2〜~ ~ ~2をbedrockで埋める（redstone_blockだけ）</li></ol>

<h2 id="c1819">clone・execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-276, 9, 1211)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g26.html#c1814">execute・fill</a> <small>(-276,9,1214)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[-276,154,1212,dz=12,c=1] -277 9 ~ /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block 4</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone ~-1 9 1212 ~-1 9 1212 ~-1 9 1211</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/clone ~ ~ ~1 ~ ~ ~1 ~ ~ ~1 filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（1体、範囲内）の位置（-277 9 ~）で：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li><li><b>（前が成功した時だけ）</b>~-1 9 1212〜~-1 9 1212を~-1 9 1211へ写す</li><li><b>（前が成功した時だけ）</b>~ ~ ~1〜~ ~ ~1を~ ~ ~1へ写す</li></ol>

<h2 id="c1821">execute・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-271, 9, 1211)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -272 151 1212 -272 153 1224 minecraft:purpur_block 0 keep</code></td></tr><tr><td>2</td><td></td><td><code>/execute @r[-272,9,1212,dz=5,type=ArmorStand] ~ ~ ~ /execute @e[dz=5,type=ArmorStand] ~ ~ ~ /tp @e[-272,9,1212,dz=5,type=ArmorStand] ~ ~ ~ ~60 ~</code></td></tr><tr><td>3</td><td></td><td><code>/execute @e[-272,9,1212,dz=5,type=ArmorStand,rym=0,ry=0,c=1] -272 151 ~ /fill ~ ~ ~ ~ ~2 ~ minecraft:air 0 replace minecraft:purpur_block 0</code></td></tr><tr><td>4</td><td></td><td><code>/tp @e[-272,9,1212,dz=5,type=ArmorStand] ~ ~ ~ ~30 ~</code></td></tr><tr><td>5</td><td></td><td><code>/execute @e[-272,9,1212,dz=5,type=ArmorStand,rym=0,ry=0,c=1] -272 151 ~7 /fill ~ ~ ~ ~ ~2 ~ minecraft:air 0 replace minecraft:purpur_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-272 151 1212〜-272 153 1224をpurpur_blockで埋める</li><li>ランダムなプレイヤー（ArmorStand、範囲内）の位置で：エンティティ（ArmorStand、範囲内）の位置で：エンティティ（ArmorStand、範囲内）を~ ~ ~へ移動</li><li>エンティティ（ArmorStand、1体、範囲内）の位置（-272 151 ~）で：~ ~ ~〜~ ~2 ~をairで埋める（purpur_blockだけ）</li><li>エンティティ（ArmorStand、範囲内）を~ ~ ~へ移動</li><li>エンティティ（ArmorStand、1体、範囲内）の位置（-272 151 ~7）で：~ ~ ~〜~ ~2 ~をairで埋める（purpur_blockだけ）</li></ol>

<h2 id="c1818">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-277, 9, 1213)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ 9 1212 ~ 9 1212 minecraft:wool 4 replace minecraft:wool 3</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ 9 1212〜~ 9 1212をwoolで埋める（woolだけ）</li></ol>

<h2 id="c1814">execute・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-276, 9, 1214)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>8個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g26.html#c1819">clone・execute</a> <small>(-276,9,1211)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~-1 9 1211 ~-1 9 1211 ~-1 9 1212</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/execute @a[-277,153,1211,dx=2,dy=1,dz=14] ~ ~ ~ /playsound minecraft:entity.villager.no master @a[c=1] ~ ~ ~ 1 1</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/clone ~-1 9 1209 ~-1 9 1210 ~-1 9 1211</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/fill -283 151 1212 -283 153 1224 minecraft:purpur_block 0 keep</code></td></tr><tr><td>5</td><td></td><td><code>/testforblock ~ ~ 1214 minecraft:command_block -1 {SuccessCount:0}</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/execute @a[-277,153,1211,dx=2,dy=1,dz=14] ~ ~ ~ /playsound minecraft:entity.experience_orb.touch master @a[c=1] ~ ~ ~ 1 1</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/testforblock ~-1 9 1212 minecraft:wool 4</code></td></tr><tr><td>8</td><td>条件付き </td><td><code>/fill -283 151 1212 -283 153 1224 minecraft:air 0 replace minecraft:purpur_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-1 9 1211〜~-1 9 1211が~-1 9 1212と同じか調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（範囲内）の位置で：音 minecraft:entity.villager.no を鳴らす</li><li><b>（前が成功した時だけ）</b>~-1 9 1209〜~-1 9 1210を~-1 9 1211へ写す</li><li><b>（前が成功した時だけ）</b>-283 151 1212〜-283 153 1224をpurpur_blockで埋める</li><li>~ ~ 1214がcommand_blockか調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（範囲内）の位置で：音 minecraft:entity.experience_orb.touch を鳴らす</li><li><b>（前が成功した時だけ）</b>~-1 9 1212がwoolか調べる</li><li><b>（前が成功した時だけ）</b>-283 151 1212〜-283 153 1224をairで埋める（purpur_blockだけ）</li></ol>

<h2 id="c1825">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-277, 9, 1216)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ 9 1212 ~ 9 1212 minecraft:wool 1 replace minecraft:wool 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ 9 1212〜~ 9 1212をwoolで埋める（woolだけ）</li></ol>

<h2 id="c1826">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-277, 9, 1220)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ 9 1212 ~ 9 1212 minecraft:wool 3 replace minecraft:wool 2</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ 9 1212〜~ 9 1212をwoolで埋める（woolだけ）</li></ol>

<h2 id="c1827">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-277, 9, 1223)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ 9 1212 ~ 9 1212 minecraft:wool 2 replace minecraft:wool 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ 9 1212〜~ 9 1212をwoolで埋める（woolだけ）</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
