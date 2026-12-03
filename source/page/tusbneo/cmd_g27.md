---
layout: tusbneo
title: "ネザー：装置28（entitydata）"
description: "ネザー：装置28（entitydata）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置28（entitydata）</div>

# ネザー：装置28（entitydata）

チェーン 8 本・コマンド 24 個。

<ul class="toc"><li><a href="#c1834">summon</a></li><li><a href="#c1833">summon</a></li><li><a href="#c1835">summon</a></li><li><a href="#c1836">「落ちてくる砂を登れ！」</a></li><li><a href="#c1832">blockdata</a></li><li><a href="#c1829">entitydata</a></li><li><a href="#c1830">clone</a></li><li><a href="#c1831">execute・tp</a></li></ul>

<h2 id="c1834">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-342, 15, 1309)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~1 ~ {NoGravity:true,Invulnerable:true,DisabledSlots:31,Invisible:true,Small:1b,UUIDLeast:1L,UUIDMost:4L,CustomName:&quot;SandTowerPoint&quot;,Pos:[0:-341.5d,1:16.0d,2:1310.5d]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~1 ~に出す（名前「SandTowerPoint」）</li></ol>

<h2 id="c1833">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-339, 15, 1309)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~1 ~ {Invulnerable:true,DisabledSlots:31,CustomNameVisible:false,CustomName:SandClock,Tags:[SystemEntity,TypeChecked],UUIDMost:4l,UUIDLeast:2l}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~1 ~に出す</li></ol>

<h2 id="c1835">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-337, 15, 1309)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~1 ~ {NoGravity:true,NoBasePlate:true,Small:true,Invulnerable:true,Invisible:true,Marker:true,DisabledSlots:31,CustomNameVisible:false,CustomName:SandController,Tags:[SystemEntity,TypeChecked],UUIDMost:4l,UUIDLeast:1l}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~1 ~に出す</li></ol>

<h2 id="c1836">「落ちてくる砂を登れ！」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-347, 16, 1305)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>9個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -354 57 1297 -351 158 1300 minecraft:air 0 replace minecraft:sand</code></td></tr><tr><td>2</td><td></td><td><code>/kill @e[-354,57,1297,dx=3,dy=101,dz=3,type=FallingSand]</code></td></tr><tr><td>3</td><td></td><td><code>/title @a[x=-363,y=57,z=1282,dx=21,dy=100,dz=19] times 0 50 20</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/title @a[x=-363,y=57,z=1282,dx=21,dy=100,dz=19] subtitle {&quot;text&quot;:&quot;落ちてくる砂を登れ！&quot;}</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/title @a[x=-363,y=57,z=1282,dx=21,dy=100,dz=19] title {&quot;text&quot;:&quot;ヘルクライム&quot;,&quot;color&quot;:&quot;red&quot;,&quot;bold&quot;:true}</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/playsound entity.elder_guardian.curse master @a[x=-363,y=57,z=1282,dx=21,dy=100,dz=19] -352.0 20.0 1299.0 0.1 0.5 1</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/tp 0-0-4-0-1 -331 16.5 1351</code></td></tr><tr><td>8</td><td>条件付き </td><td><code>/tp 0-0-4-0-2 -347 18.35 1308</code></td></tr><tr><td>9</td><td>条件付き </td><td><code>/setblock -347 17 1308 minecraft:stone_pressure_plate 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-354 57 1297〜-351 158 1300をairで埋める（sandだけ）</li><li>エンティティ（FallingSand、範囲内）を消す</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（範囲内）に副題で「落ちてくる砂を登れ！」<div class="mcpv">落ちてくる砂を登れ！</div></li><li><b>（前が成功した時だけ）</b>プレイヤー全員（範囲内）に大きく「ヘルクライム」<div class="mcpv"><span class="mc-red mc-bold">ヘルクライム</span></div></li><li><b>（前が成功した時だけ）</b>音 entity.elder_guardian.curse を鳴らす</li><li><b>（前が成功した時だけ）</b>固定エンティティ（0-0-4-0-1）を-331 16.5 1351へ移動</li><li><b>（前が成功した時だけ）</b>固定エンティティ（0-0-4-0-2）を-347 18.35 1308へ移動</li><li><b>（前が成功した時だけ）</b>-347 17 1308にstone_pressure_plateを置く</li></ol>

<h2 id="c1832">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-345, 16, 1305)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {Text1:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/execute @p -347 16 1305 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block\&quot;}}&quot;,Text2:&quot;{\&quot;text\&quot;:\&quot;ヘルクライム\&quot;,\&quot;bold\&quot;:true,\&quot;color\&quot;:\&quot;dark_red\&quot;}&quot;,Text3:&quot;{\&quot;text\&quot;:\&quot;リセット&amp;スタート\&quot;,\&quot;color\&quot;:\&quot;dark_gray\&quot;,\&quot;bold\&quot;:true}&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {Text1:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_comm にする</li></ol>

<h2 id="c1829">entitydata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-357, 16, 1308)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g27.html#c1830">clone</a> <small>(-356,16,1308)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[type=FallingSand,x=-354,y=143,z=1297,dx=3,dy=0,dz=3] {HurtEntities:true,FallHurtAmount:5,FallHurtMax:5}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（FallingSand、範囲内）のデータを書き換える</li></ol>

<h2 id="c1830">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-356, 16, 1308)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g27.html#c1831">execute・tp</a> <small>(-347,16,1308)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g27.html#c1829">entitydata</a> <small>(-357,16,1308)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~-1 ~ ~ ~-1 ~ ~ ~-1 ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-1 ~ ~〜~-1 ~ ~を~-1 ~ ~へ写す</li></ol>

<h2 id="c1831">execute・tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-347, 16, 1308)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>9個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g27.html#c1830">clone</a> <small>(-356,16,1308)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[x=-363,y=57,z=1282,dx=21,dy=100,dz=19] ~ ~ ~ /playsound block.note.harp master @a[c=1] ~ ~ ~ 1 1.44 1</code></td></tr><tr><td>2</td><td></td><td><code>/testforblock ~1 ~ ~ minecraft:command_block -1 {SuccessCount:0}</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/tp 0-0-4-0-1 -337 16.5 1309</code></td></tr><tr><td>4</td><td></td><td><code>/execute 0-0-4-0-1 ~1 ~ ~1 /clone ~ 16 ~ ~3 80 ~3 -354 57 1297 filtered normal minecraft:air</code></td></tr><tr><td>5</td><td></td><td><code>/execute 0-0-4-0-1 ~1 ~ ~1 /clone ~ 102 ~ ~3 116 ~3 -354 143 1297 filtered normal minecraft:sand</code></td></tr><tr><td>6</td><td></td><td><code>/execute 0-0-4-0-1 ~ ~ ~ detect ~ ~ ~ minecraft:stained_glass 2 /tp 0-0-4-0-1 -325 ~ ~-6</code></td></tr><tr><td>7</td><td></td><td><code>/execute 0-0-4-0-1 ~ ~ ~ detect ~ ~ ~ minecraft:stained_glass 5 /tp 0-0-4-0-1 ~-6 ~ ~</code></td></tr><tr><td>8</td><td>条件付き </td><td><code>/tp 0-0-4-0-2 -347 18.5 1308</code></td></tr><tr><td>9</td><td></td><td><code>/clone ~-1 ~ ~ ~-1 ~ ~ ~-1 ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（範囲内）の位置で：音 block.note.harp を鳴らす</li><li>~1 ~ ~がcommand_blockか調べる</li><li><b>（前が成功した時だけ）</b>固定エンティティ（0-0-4-0-1）を-337 16.5 1309へ移動</li><li>固定エンティティ（0-0-4-0-1）の位置（~1 ~ ~1）で：~ 16 ~〜~3 80 ~3を-354 57 1297へ写す</li><li>固定エンティティ（0-0-4-0-1）の位置（~1 ~ ~1）で：~ 102 ~〜~3 116 ~3を-354 143 1297へ写す</li><li>固定エンティティ（0-0-4-0-1）の位置で、~ ~ ~がstained_glassなら：固定エンティティ（0-0-4-0-1）を-325 ~ ~-6へ移動</li><li>固定エンティティ（0-0-4-0-1）の位置で、~ ~ ~がstained_glassなら：固定エンティティ（0-0-4-0-1）を~-6 ~ ~へ移動</li><li><b>（前が成功した時だけ）</b>固定エンティティ（0-0-4-0-2）を-347 18.5 1308へ移動</li><li>~-1 ~ ~〜~-1 ~ ~を~-1 ~ ~へ写す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
