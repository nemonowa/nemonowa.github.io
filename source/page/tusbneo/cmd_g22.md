---
layout: tusbneo
title: "ネザー：装置23（summon）"
description: "ネザー：装置23（summon）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置23（summon）</div>

# ネザー：装置23（summon）

チェーン 6 本・コマンド 27 個。

<ul class="toc"><li><a href="#c1859">execute・tp</a></li><li><a href="#c1858">summon</a></li><li><a href="#c1860">summon</a></li><li><a href="#c1872">「駆け抜けろ！」</a></li><li><a href="#c1871">from</a></li><li><a href="#c1870">blockdata</a></li></ul>

<h2 id="c1859">execute・tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-542, 55, 1295)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>12個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/fill ~ ~1 ~ ~ ~1 ~ minecraft:stone_pressure_plate 0 replace minecraft:stone_pressure_plate</code></td></tr><tr><td>2</td><td></td><td><code>/tp @e[dy=2] ~ 56.8 ~</code></td></tr><tr><td>3</td><td></td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:glass 0 /fill -535 ~ ~ -495 ~ ~41 minecraft:air 0</code></td></tr><tr><td>4</td><td></td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:stained_glass 1 /execute 0-0-4-0-4 -523 64 1324 /fill ~ ~ ~ ~3 ~17 ~3 minecraft:air 0</code></td></tr><tr><td>5</td><td></td><td><code>/tp 0-0-4-0-4 ~ ~1 ~</code></td></tr><tr><td>6</td><td></td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:glass 0 /clone -587 ~ ~ -547 ~ ~41 -535 ~ ~ masked normal</code></td></tr><tr><td>7</td><td></td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:stained_glass 3 /execute 0-0-4-0-4 -575 64 1324 /clone ~ ~ ~ ~3 ~17 ~3 ~52 ~ ~ </code></td></tr><tr><td>8</td><td>条件付き </td><td><code>/tp 0-0-4-0-4 ~ ~13 ~</code></td></tr><tr><td>9</td><td></td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:air 0 /entitydata 0-0-4-0-5 {NoGravity:true}</code></td></tr><tr><td>10</td><td></td><td><code>/effect @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] minecraft:speed 0</code></td></tr><tr><td>11</td><td></td><td><code>/effect @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] minecraft:speed 10 12</code></td></tr><tr><td>12</td><td>条件付き </td><td><code>/playsound block.note.harp master @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] -515.0 120 1313.0 0.1 1.68 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~をstone_pressure_plateで埋める（stone_pressure_plateだけ）</li><li>エンティティ（範囲内）を~ 56.8 ~へ移動</li><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がglassなら：-535 ~ ~〜-495 ~ ~41をairで埋める</li><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がstained_glassなら：固定エンティティ（0-0-4-0-4）の位置（-523 64 1324）で：~ ~ ~〜~3 ~17 ~3をairで埋める</li><li>固定エンティティ（0-0-4-0-4）を~ ~1 ~へ移動</li><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がglassなら：-587 ~ ~〜-547 ~ ~41を-535 ~ ~へ写す</li><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がstained_glassなら：固定エンティティ（0-0-4-0-4）の位置（-575 64 1324）で：~ ~ ~〜~3 ~17 ~3を~52 ~ ~へ写す</li><li><b>（前が成功した時だけ）</b>固定エンティティ（0-0-4-0-4）を~ ~13 ~へ移動</li><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がairなら：固定エンティティ（0-0-4-0-5）のデータを書き換える</li><li>プレイヤー全員（範囲内）にspeed（0秒・強さ1）</li><li>プレイヤー全員（範囲内）にspeed（10秒・強さ13）</li><li><b>（前が成功した時だけ）</b>音 block.note.harp を鳴らす</li></ol>

<h2 id="c1858">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-542, 53, 1293)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~1 ~ {Invulnerable:true,DisabledSlots:31,Marker:true,NoGravity:true,Small:true,NoBasePlate:true,Invisible:true,CustomNameVisible:true,CustomName:&quot;RunController&quot;,UUIDMost:4l,UUIDLeast:4l}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~1 ~に出す（名前「RunController」）</li></ol>

<h2 id="c1860">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-542, 53, 1295)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~6 ~ {Invulnerable:true,DisabledSlots:31,CustomNameVisible:true,CustomName:&quot;RunClock&quot;,UUIDMost:4l,UUIDLeast:5l}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~6 ~に出す（名前「RunClock」）</li></ol>

<h2 id="c1872">「駆け抜けろ！」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-542, 55, 1297)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>11個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:glass 0 /fill -535 ~ ~ -495 ~1 ~41 minecraft:air 0</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-4 ~ ~ ~ detect ~ ~ ~ minecraft:stained_glass -1 /execute 0-0-4-0-4 -523 64 1324 /fill ~ ~ ~ ~3 ~17 ~3 minecraft:air 0</code></td></tr><tr><td>3</td><td></td><td><code>/tp 0-0-4-0-4 ~ 54.5 ~</code></td></tr><tr><td>4</td><td></td><td><code>/entitydata 0-0-4-0-5 {NoGravity:false}</code></td></tr><tr><td>5</td><td></td><td><code>/tp 0-0-4-0-5 ~ 56.5 ~</code></td></tr><tr><td>6</td><td></td><td><code>/effect @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] minecraft:speed 0</code></td></tr><tr><td>7</td><td></td><td><code>/effect @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] minecraft:speed 10 12</code></td></tr><tr><td>8</td><td>条件付き </td><td><code>/playsound entity.horse.armor master @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] -515.0 120 1313.0 0.1 0.5 1</code></td></tr><tr><td>9</td><td>条件付き </td><td><code>/title @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] times 0 40 20</code></td></tr><tr><td>10</td><td>条件付き </td><td><code>/title @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] subtitle {&quot;text&quot;:&quot;駆け抜けろ！&quot;}</code></td></tr><tr><td>11</td><td>条件付き </td><td><code>/title @a[x=-538,y=54,z=1273,dx=46,dy=44,dz=62] title {&quot;text&quot;:&quot;スピードラン&quot;,&quot;color&quot;:&quot;dark_aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がglassなら：-535 ~ ~〜-495 ~1 ~41をairで埋める</li><li>固定エンティティ（0-0-4-0-4）の位置で、~ ~ ~がstained_glassなら：固定エンティティ（0-0-4-0-4）の位置（-523 64 1324）で：~ ~ ~〜~3 ~17 ~3をairで埋める</li><li>固定エンティティ（0-0-4-0-4）を~ 54.5 ~へ移動</li><li>固定エンティティ（0-0-4-0-5）のデータを書き換える</li><li>固定エンティティ（0-0-4-0-5）を~ 56.5 ~へ移動</li><li>プレイヤー全員（範囲内）にspeed（0秒・強さ1）</li><li>プレイヤー全員（範囲内）にspeed（10秒・強さ13）</li><li><b>（前が成功した時だけ）</b>音 entity.horse.armor を鳴らす</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（範囲内）に副題で「駆け抜けろ！」<div class="mcpv">駆け抜けろ！</div></li><li><b>（前が成功した時だけ）</b>プレイヤー全員（範囲内）に大きく「スピードラン」<div class="mcpv"><span class="mc-dark_aqua">スピードラン</span></div></li></ol>

<h2 id="c1871">from</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-542, 57, 1300)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>from -587 y 1291 to -547 y 1334   -589 -&gt; -537 --&gt; -586 -&gt; -534  /clone -575 64 1324 -572 80 1327</code></td></tr></tbody></table></div>

<h2 id="c1870">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-542, 57, 1302)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {Text2:&quot;{\&quot;text\&quot;:\&quot;スピードラン\&quot;,\&quot;color\&quot;:\&quot;dark_aqua\&quot;,\&quot;bold\&quot;:true}&quot;,Text3:&quot;{\&quot;text\&quot;:\&quot;リセット＆スタート\&quot;,\&quot;color\&quot;:\&quot;dark_gray\&quot;}&quot;,Text1:&quot;{\&quot;text\&quot;:\&quot;\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/clone -542 55 1297 -542 55 1297 -542 55 1297 filtered force minecraft:command_block\&quot;}}&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {Text2:&quot;{\&quot;text\&quot;:\&quot;スピードラン\&quot;,\&quot;color\&quot;:\&quot;dark_aqua\&quot;,\&quot;bold\ にする</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
