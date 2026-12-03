---
layout: tusbneo
title: "ネザー：装置33（blockdata）"
description: "ネザー：装置33（blockdata）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置33（blockdata）</div>

# ネザー：装置33（blockdata）

チェーン 7 本・コマンド 20 個。

<ul class="toc"><li><a href="#c1763">execute</a></li><li><a href="#c1762">summon</a></li><li><a href="#c1758">blockdata</a></li><li><a href="#c1757">blockdata</a></li><li><a href="#c1761">summon・fill</a></li><li><a href="#c1759">「蛇に乗って進め！」</a></li><li><a href="#c1760">tp・fill</a></li></ul>

<h2 id="c1763">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-376, 91, 1081)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g32.html#c1761">summon・fill</a> <small>(-377,91,1084)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/execute 0-0-4-0-6 ~ ~0.4375 ~ /setblock ~ ~27 ~ minecraft:quartz_block 0 keep</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-7 ~ ~0.4375 ~ /setblock ~ ~27 ~ minecraft:air 0 replace minecraft:quartz_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-6）の位置（~ ~0.4375 ~）で：~ ~27 ~にquartz_blockを置く</li><li>固定エンティティ（0-0-4-0-7）の位置（~ ~0.4375 ~）で：~ ~27 ~にairを置く</li></ol>

<h2 id="c1762">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-377, 91, 1083)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g32.html#c1760">tp・fill</a> <small>(-377,92,1086)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g32.html#c1758">blockdata</a> <small>(-373,91,1083)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon MinecartRideable -376 59 1089 {CustomName:&quot;SnakeBreak&quot;,UUIDMost:4l,UUIDLeast:7l,Tags:[SystemEntity,TypeChecked]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>MinecartRideableを-376 59 1089に出す（名前「SnakeBreak」）</li></ol>

<h2 id="c1758">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-373, 91, 1083)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g32.html#c1762">summon</a> <small>(-377,91,1083)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {Text2:&quot;{\&quot;text\&quot;:\&quot;ライクスネーク\&quot;,\&quot;color\&quot;:\&quot;dark_green\&quot;,\&quot;bold\&quot;:true}&quot;,Text3:&quot;{\&quot;text\&quot;:\&quot;リセット＆スタート\&quot;,\&quot;color\&quot;:\&quot;dark_gray\&quot;}&quot;,Text4:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/clone -377 91 1086 -377 92 1086 -377 91 1086 filtered force minecraft:command_block\&quot;}}&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {Text2:&quot;{\&quot;text\&quot;:\&quot;ライクスネーク\&quot;,\&quot;color\&quot;:\&quot;dark_green\&quot;,\&quot;bol にする</li></ol>

<h2 id="c1757">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-371, 91, 1083)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {Text1:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/effect @p minecraft:instant_health 1 4\&quot;}}&quot;,Text2:&quot;{\&quot;text\&quot;:\&quot;↑上に戻る↑\&quot;,\&quot;color\&quot;:\&quot;dark_aqua\&quot;,\&quot;bold\&quot;:true}&quot;,Text3:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/effect @p minecraft:saturation 1 16\&quot;}}&quot;,Text4:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/tp @p -376 90 1089 -45 20\&quot;}}&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {Text1:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_comm にする</li></ol>

<h2 id="c1761">summon・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-377, 91, 1084)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g32.html#c1760">tp・fill</a> <small>(-377,92,1086)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g32.html#c1763">execute</a> <small>(-376,91,1081)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon MinecartRideable -376 59 1089 {CustomName:&quot;SnakeBlock&quot;,UUIDMost:4l,UUIDLeast:6l,Tags:[SystemEntity,TypeChecked]}</code></td></tr><tr><td>2</td><td></td><td><code>/fill -377 91 1081 -377 91 1081 minecraft:redstone_block 0 replace minecraft:lapis_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>MinecartRideableを-376 59 1089に出す（名前「SnakeBlock」）</li><li>-377 91 1081〜-377 91 1081をredstone_blockで埋める（lapis_blockだけ）</li></ol>

<h2 id="c1759">「蛇に乗って進め！」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-377, 91, 1086)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>9個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -376 87 1089 -353 78 1112 minecraft:air</code></td></tr><tr><td>2</td><td></td><td><code>/kill 0-0-4-0-6</code></td></tr><tr><td>3</td><td></td><td><code>/kill 0-0-4-0-7</code></td></tr><tr><td>4</td><td></td><td><code>/fill -377 91 1081 -377 91 1081 minecraft:lapis_block 0 replace minecraft:redstone_block</code></td></tr><tr><td>5</td><td></td><td><code>/clone -358 49 1088 -356 51 1088 -358 79 1088</code></td></tr><tr><td>6</td><td></td><td><code>/playsound entity.wolf.shake master @a[-376,62,1089,dx=23,dy=28,dz=23] -364.0 110.0 1101.0 0.1 0.75 1</code></td></tr><tr><td>7</td><td></td><td><code>/title @a[-376,62,1089,dx=23,dy=28,dz=23] times 0 40 20</code></td></tr><tr><td>8</td><td></td><td><code>/title @a[-376,62,1089,dx=23,dy=28,dz=23] subtitle {&quot;text&quot;:&quot;蛇に乗って進め！&quot;}</code></td></tr><tr><td>9</td><td></td><td><code>/title @a[-376,62,1089,dx=23,dy=28,dz=23] title {&quot;text&quot;:&quot;ライクスネーク&quot;,&quot;color&quot;:&quot;dark_green&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-376 87 1089〜-353 78 1112をairで埋める</li><li>固定エンティティ（0-0-4-0-6）を消す</li><li>固定エンティティ（0-0-4-0-7）を消す</li><li>-377 91 1081〜-377 91 1081をlapis_blockで埋める（redstone_blockだけ）</li><li>-358 49 1088〜-356 51 1088を-358 79 1088へ写す</li><li>音 entity.wolf.shake を鳴らす</li><li>プレイヤー全員（範囲内）に副題で「蛇に乗って進め！」<div class="mcpv">蛇に乗って進め！</div></li><li>プレイヤー全員（範囲内）に大きく「ライクスネーク」<div class="mcpv"><span class="mc-dark_green">ライクスネーク</span></div></li></ol>

<h2 id="c1760">tp・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-377, 92, 1086)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>4個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g32.html#c1761">summon・fill</a> <small>(-377,91,1084)</small><br><a href="cmd_g32.html#c1762">summon</a> <small>(-377,91,1083)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ ~1 ~-3 ~ ~1 ~-2 minecraft:stone_pressure_plate 0 replace minecraft:stone_pressure_plate</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~ ~-1 ~-2 ~ ~-1 ~-1 ~ ~-1 ~-2 filtered force minecraft:command_block</code></td></tr><tr><td>3</td><td></td><td><code>/tp @e[dy=1] ~ 93.45 ~</code></td></tr><tr><td>4</td><td></td><td><code>/tp @e[dy=1] ~ 93.65 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~-3〜~ ~1 ~-2をstone_pressure_plateで埋める（stone_pressure_plateだけ）</li><li>~ ~-1 ~-2〜~ ~-1 ~-1を~ ~-1 ~-2へ写す</li><li>エンティティ（範囲内）を~ 93.45 ~へ移動</li><li>エンティティ（範囲内）を~ 93.65 ~へ移動</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
