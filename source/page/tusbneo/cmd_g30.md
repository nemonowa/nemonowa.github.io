---
layout: tusbneo
title: "区画外：装置31（execute・kill）"
description: "区画外：装置31（execute・kill）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 区画外：装置31（execute・kill）</div>

# 区画外：装置31（execute・kill）

チェーン 3 本・コマンド 22 個。

<ul class="toc"><li><a href="#c749">ストップ</a></li><li><a href="#c748">execute・kill</a></li><li><a href="#c750">execute・kill</a></li></ul>

<h2 id="c749">ストップ</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2304, 11, 1897)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/execute @e[type=Item,tag=!TypeChecked] ~ ~1 ~ detect ~ ~ ~ minecraft:log -1 /setblock ~ ~ ~ minecraft:air 0 destroy</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[type=Item,tag=!TypeChecked] ~ ~1 ~ detect ~ ~ ~ minecraft:log2 -1 /setblock ~ ~ ~ minecraft:air 0 destroy</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players test #EntityCount Global * 0</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/fill -1921 ~ ~ -1921 ~ ~ minecraft:lapis_block 0 replace minecraft:redstone_block 0 ###ストップ</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（Item、タグTypeCheckedなし）の位置（~ ~1 ~）で、~ ~ ~がlogなら：~ ~ ~にairを置く</li><li>エンティティ（Item、タグTypeCheckedなし）の位置（~ ~1 ~）で、~ ~ ~がlog2なら：~ ~ ~にairを置く</li><li>#EntityCountの Global が *〜0 か調べる</li><li><b>（前が成功した時だけ）</b>-1921 ~ ~〜-1921 ~ ~をlapis_blockで埋める（redstone_blockだけ）</li></ol>

<h2 id="c748">execute・kill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2304, 10, 1897)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>13個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=LogBreakPoint] ~ ~ ~ /clone ~-9 ~-1 ~-9 ~9 ~ ~9 -1923 3 -87 filtered normal minecraft:log</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/execute @e[tag=LogBreakPoint] ~ ~ ~ /fill ~-9 ~-1 ~-9 ~9 ~ ~9 minecraft:wheat 0 replace minecraft:log</code></td></tr><tr><td>3</td><td></td><td><code>/execute @e[tag=LogBreakPoint] ~ ~ ~ /clone ~-9 ~-1 ~-9 ~9 ~ ~9 -1923 3 -87 filtered normal minecraft:log2</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/execute @e[tag=LogBreakPoint] ~ ~ ~ /fill ~-9 ~-1 ~-9 ~9 ~ ~9 minecraft:wheat 0 replace minecraft:log2</code></td></tr><tr><td>5</td><td></td><td><code>/execute @e[tag=LogBreakPoint] ~ ~ ~ /clone ~-9 ~-1 ~-9 ~9 ~ ~9 ~-9 ~-1 ~-9 filtered force minecraft:air</code></td></tr><tr><td>6</td><td></td><td><code>/execute @e[tag=LogBreakPoint] ~-9 ~-1 ~-9 /scoreboard players tag @e[dx=18,dy=1,dz=18,type=Item,tag=] add LogBreakRoot</code></td></tr><tr><td>7</td><td></td><td><code>/execute @e[type=Item,tag=LogBreakRoot] ~ ~1 ~ detect ~ ~ ~ minecraft:log -1 /setblock ~ ~ ~ minecraft:air 0 destroy</code></td></tr><tr><td>8</td><td></td><td><code>/execute @e[type=Item,tag=LogBreakRoot] ~ ~1 ~ detect ~ ~ ~ minecraft:log2 -1 /setblock ~ ~ ~ minecraft:air 0 destroy</code></td></tr><tr><td>9</td><td></td><td><code>/kill @e[tag=LogBreakRoot]</code></td></tr><tr><td>10</td><td>条件付き </td><td><code>/fill -1921 14 ~ -1921 14 ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0</code></td></tr><tr><td>11</td><td></td><td><code>/fill -1923 3 -87 -1905 11 -69 minecraft:air 0 destroy</code></td></tr><tr><td>12</td><td></td><td><code>/execute @e[tag=LogBreakPoint,c=1] ~ ~ ~ /tp @e[-1923,3,-87,dx=18,dy=8,dz=18,type=Item] @e[dx=0,c=1]</code></td></tr><tr><td>13</td><td></td><td><code>/kill @e[tag=LogBreakPoint] </code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグLogBreakPoint）の位置で：~-9 ~-1 ~-9〜~9 ~ ~9を-1923 3 -87へ写す</li><li><b>（前が成功した時だけ）</b>エンティティ（タグLogBreakPoint）の位置で：~-9 ~-1 ~-9〜~9 ~ ~9をwheatで埋める（logだけ）</li><li>エンティティ（タグLogBreakPoint）の位置で：~-9 ~-1 ~-9〜~9 ~ ~9を-1923 3 -87へ写す</li><li><b>（前が成功した時だけ）</b>エンティティ（タグLogBreakPoint）の位置で：~-9 ~-1 ~-9〜~9 ~ ~9をwheatで埋める（log2だけ）</li><li>エンティティ（タグLogBreakPoint）の位置で：~-9 ~-1 ~-9〜~9 ~ ~9を~-9 ~-1 ~-9へ写す</li><li>エンティティ（タグLogBreakPoint）の位置（~-9 ~-1 ~-9）で：エンティティ（Item、タグ、範囲内）にタグ LogBreakRoot を付ける</li><li>エンティティ（Item、タグLogBreakRoot）の位置（~ ~1 ~）で、~ ~ ~がlogなら：~ ~ ~にairを置く</li><li>エンティティ（Item、タグLogBreakRoot）の位置（~ ~1 ~）で、~ ~ ~がlog2なら：~ ~ ~にairを置く</li><li>エンティティ（タグLogBreakRoot）を消す</li><li><b>（前が成功した時だけ）</b>-1921 14 ~〜-1921 14 ~をredstone_blockで埋める（lapis_blockだけ）</li><li>-1923 3 -87〜-1905 11 -69をairで埋める</li><li>エンティティ（タグLogBreakPoint、1体）の位置で：エンティティ（Item、範囲内）をエンティティ（1体、範囲内）へ移動</li><li>エンティティ（タグLogBreakPoint）を消す</li></ol>

<h2 id="c750">execute・kill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2304, 10, 1899)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=TentPoint] ~ ~ ~ /playsound entity.zombie.attack_door_wood master @a[r=16] ~ ~ ~ 1 0.5 1</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[rm=0,tag=TentPoint] ~ ~ ~ /execute @e[r=0,tag=TentPoint,score_Global_min=243] ~ ~ ~ /clone -1923 13 -75 -1917 17 -69 ~-3 ~-1 ~-3 masked</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/execute @e[rm=0,tag=TentPoint] ~ ~ ~ /kill @e[dx=0,tag=TentPoint,score_Global_min=243]</code></td></tr><tr><td>4</td><td></td><td><code>/execute @e[tag=TentPoint] ~ ~ ~ /blockdata ~ ~ ~ {Text3:&quot;{\&quot;translate\&quot;:\&quot;⇐ ⇐%1$s⇒ ⇒\&quot;,\&quot;color\&quot;:\&quot;dark_green\&quot;,\&quot;bold\&quot;:true,\&quot;with\&quot;:[{\&quot;text\&quot;:\&quot;せまーい!\&quot;,\&quot;color\&quot;:\&quot;red\&quot;}],\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/scoreboard players operation @e[r=0,tag=TentPoint,c=1] Global = #BlockCount Global\&quot;}}&quot;,Text4:&quot;{\&quot;translate\&quot;:\&quot;⇐ ⇐ %1$s ⇒ ⇒\&quot;,\&quot;color\&quot;:\&quot;dark_green\&quot;,\&quot;bold\&quot;:true,\&quot;with\&quot;:[{\&quot;text\&quot;:\&quot;٩(๑`^´๑)۶\&quot;,\&quot;color\&quot;:\&quot;red\&quot;}],\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/execute 0-0-1-0-1 ~ 13 -86 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block 5\&quot;}}&quot;}</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/kill @e[tag=TentPoint] </code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグTentPoint）の位置で：音 entity.zombie.attack_door_wood を鳴らす</li><li>エンティティ（0m以上離れた、タグTentPoint）の位置で：エンティティ（Global≥243、半径0m以内、タグTentPoint）の位置で：-1923 13 -75〜-1917 17 -69を~-3 ~-1 ~-3へ写す</li><li><b>（前が成功した時だけ）</b>エンティティ（0m以上離れた、タグTentPoint）の位置で：エンティティ（Global≥243、タグTentPoint、範囲内）を消す</li><li>エンティティ（タグTentPoint）の位置で：~ ~ ~のブロックのデータを {Text3:&quot;{\&quot;translate\&quot;:\&quot;⇐ ⇐%1$s⇒ ⇒\&quot;,\&quot;color\&quot;:\&quot;dark_green にする</li><li><b>（前が成功した時だけ）</b>エンティティ（タグTentPoint）を消す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
