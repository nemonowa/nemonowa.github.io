---
layout: tusbneo
title: "テーブルマウンテン：小さな仕掛け"
description: "テーブルマウンテン：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; テーブルマウンテン：小さな仕掛け</div>

# テーブルマウンテン：小さな仕掛け

チェーン 44 本・コマンド 63 個。

<ul class="toc"><li><a href="#c1195">setblock</a></li><li><a href="#c1198">setblock</a></li><li><a href="#c1196">「ワープクリスタル【テーブルマウンテン 大橋】」</a></li><li><a href="#c1197">summon・clone</a></li><li><a href="#c1163">blockdata</a></li><li><a href="#c1164">tp・clear</a></li><li><a href="#c1176">ゲートウェイコマンドブロック</a></li><li><a href="#c1173">testfor・testforblock</a></li><li><a href="#c1172">entitydata・tp</a></li><li><a href="#c1174">entitydata・setblock</a></li><li><a href="#c1175">summon</a></li><li><a href="#c1178">execute</a></li><li><a href="#c1187">setblock</a></li><li><a href="#c1186">setblock</a></li><li><a href="#c1189">tp</a></li><li><a href="#c1191">clear・tp</a></li><li><a href="#c1190">execute</a></li><li><a href="#c1181">scoreboard・tp</a></li><li><a href="#c21">summon</a></li><li><a href="#c1180">setblock</a></li><li><a href="#c1183">summon</a></li><li><a href="#c1192">summon</a></li><li><a href="#c1182">summon</a></li><li><a href="#c18">summon</a></li><li><a href="#c15">summon</a></li><li><a href="#c1188">summon</a></li><li><a href="#c1193">summon</a></li><li><a href="#c20">summon</a></li><li><a href="#c1184">「扉が半分開いた。」</a></li><li><a href="#c1168">「扉が半分開いた。」</a></li><li><a href="#c1179">summon</a></li><li><a href="#c1165">fill</a></li><li><a href="#c1171">setblock・summon</a></li><li><a href="#c1177">execute</a></li><li><a href="#c1166">fill</a></li><li><a href="#c14">clone</a></li><li><a href="#c1185">summon</a></li><li><a href="#c19">summon</a></li><li><a href="#c1194">summon</a></li><li><a href="#c1170">summon</a></li><li><a href="#c1169">summon</a></li><li><a href="#c1167">summon</a></li><li><a href="#c17">summon</a></li><li><a href="#c16">summon</a></li></ul>

<h2 id="c1195">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (15, 0, -2153)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 12 1 -2153 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>12 1 -2153にairを置く</li></ol>

<h2 id="c1198">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (30, 0, -2141)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 30 1 -2145 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>30 1 -2145にairを置く</li></ol>

<h2 id="c1196">「ワープクリスタル【テーブルマウンテン 大橋】」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (30, 1, -2151)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s3.html#c1197">summon・clone</a> <small>(30,1,-2149)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 29 16 -1846 29 17 -1846 minecraft:air 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【テーブルマウンテン 大橋】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>29 16 -1846〜29 17 -1846をairで埋める</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「ワープクリスタル【テーブルマウンテン 大橋】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【テーブルマウンテン 大橋】が開通した。</span></div></li></ol>

<h2 id="c1197">summon・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (30, 1, -2149)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s3.html#c1196">「ワープクリスタル【テーブルマウンテン 大橋】」</a> <small>(30,1,-2151)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon XPOrb ~ ~ ~ {Passengers:[{id:&quot;Arrow&quot;,xTile:29,yTile:16,zTile:-1847,life:1200s}],Age:6000s}</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~ ~ ~-1 ~ ~ ~-1 ~ ~ ~-1 filtered force command_block 2</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>XPOrbを~ ~ ~に出す</li><li>~ ~ ~-1〜~ ~ ~-1を~ ~ ~-1へ写す</li></ol>

<h2 id="c1163">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (21, 15, -1844)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata 21 20 -1849 {SpawnData:{id:Zombie,CustomName:果実,Team:Yellow,NoAI:true,Silent:true,DeathLootTable:&quot;minecraft:empty&quot;,Health:0.01f,Attributes:[{Name:generic.maxHealth,Base:0.01f}],ActiveEffects:[{Id:14b,Duration:2147483647,Amplifier:127b,ShowParticles:false},{Id:25b,Duration:2147483647,Amplifier:-1b,ShowParticles:false}],ArmorItems:[{},{},{},{id:minecraft:pumpkin_pie,Count:1b}],ArmorDropChances:[0f,0f,0f,2f]},SpawnPotentials:}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>21 20 -1849のブロックのデータを {SpawnData:{id:Zombie,CustomName:果実,Team:Yellow,NoAI:true,Si にする</li></ol>

<h2 id="c1164">tp・clear</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (24, 17, -1829)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @a[c=1] 20 32 -1829 0 0</code></td></tr><tr><td>2</td><td></td><td><code>/clear @a[c=1]</code></td></tr><tr><td>3</td><td></td><td><code></code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（1体）を20 32 -1829へ移動</li><li>プレイヤー全員（1体）の持ち物からすべてを消す</li></ol>

<h2 id="c1176">ゲートウェイコマンドブロック</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (16, 48, -2221)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 16 50 -2222 minecraft:anvil 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>16 50 -2222にanvilを置く</li></ol>

<h2 id="c1173">testfor・testforblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (11, 50, -2218)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s3.html#c1172">entitydata・tp</a> <small>(12,50,-2218)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testfor @e[14,51,-2218,type=ItemFrame,tag=Capsule,c=1] {Item:{id:&quot;minecraft:emerald_block&quot;}}</code></td></tr><tr><td>2</td><td></td><td><code>/testforblock ~ ~ ~1 minecraft:command_block -1 {SuccessCount:0}</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/entitydata @e[14,51,-2218,type=ItemFrame,tag=Capsule,c=1] {TileX:10,Invulnerable:false}</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/summon Arrow 10 51.5 -2218 {Motion:[-1d,0d,0d],life:1200s,Silent:true}</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/clone ~1 ~ ~4 ~1 ~ ~4 ~1 ~ ~4 filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（ItemFrame、タグCapsule、1体）がいるか調べる</li><li>~ ~ ~1がcommand_blockか調べる</li><li><b>（前が成功した時だけ）</b>エンティティ（ItemFrame、タグCapsule、1体）のデータを書き換える</li><li><b>（前が成功した時だけ）</b>Arrowを10 51.5 -2218に出す</li><li><b>（前が成功した時だけ）</b>~1 ~ ~4〜~1 ~ ~4を~1 ~ ~4へ写す</li></ol>

<h2 id="c1172">entitydata・tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (12, 50, -2218)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>3個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s3.html#c1173">testfor・testforblock</a> <small>(11,50,-2218)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[10,51,-2218,type=ItemFrame,tag=Capsule,c=1] {TileX:14,Invulnerable:true}</code></td></tr><tr><td>2</td><td></td><td><code>/tp @e[10,51,-2218,type=Item,c=1] ~4 ~ ~</code></td></tr><tr><td>3</td><td></td><td><code>/setblock 12 51 -2218 minecraft:unpowered_comparator 3</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（ItemFrame、タグCapsule、1体）のデータを書き換える</li><li>エンティティ（Item、1体）を~4 ~ ~へ移動</li><li>12 51 -2218にunpowered_comparatorを置く</li></ol>

<h2 id="c1174">entitydata・setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (12, 51, -2220)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[14,51,-2218,type=ItemFrame,tag=Capsule,c=1] {Item:{id:&quot;minecraft:air&quot;},ItemRotation:0b}</code></td></tr><tr><td>2</td><td></td><td><code>/setblock 12 51 -2218 minecraft:unpowered_comparator 3</code></td></tr><tr><td>3</td><td></td><td><code>/summon Skeleton 15.3 50.5 -2218 {DeathLootTable:&quot;usb:gameplay/capsule&quot;,id:Skeleton,NoAI:true,DeathTime:19s,HandItems:[],ArmorItems:[],ActiveEffects:[{Id:6b,Duration:100,Amplifier:5b,ShowParticles:false},{Id:14b,Duration:100,Amplifier:0b,ShowParticles:false}],Tags:[TypeChecked]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（ItemFrame、タグCapsule、1体）のデータを書き換える</li><li>12 51 -2218にunpowered_comparatorを置く</li><li>Skeletonを15.3 50.5 -2218に出す</li></ol>

<h2 id="c1175">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (7, 53, -2217)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1178">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (37, 58, -2214)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c469">summon・clone</a> <small>(-1910,4,-98)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1910 4 -98 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1910 4 -98）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1187">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (24, 65, -2190)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~-3 ~3 ~-3 air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-3 ~3 ~-3にairを置く</li></ol>

<h2 id="c1186">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (25, 65, -2190)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~-4 ~4 ~-3 air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-4 ~4 ~-3にairを置く</li></ol>

<h2 id="c1189">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (46, 65, -2182)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @a[tag=TAC,r=5] 25 82 -2188.5</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（タグTAC、半径5m以内）を25 82 -2188.5へ移動</li></ol>

<h2 id="c1191">clear・tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (49, 65, -2182)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clear @a[r=5] minecraft:feather 0 1 {display:{Name:&quot;§c§lこの手に限る。&quot;}}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tp @a[r=5] 25 82 -2188.5</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径5m以内）の持ち物からfeatherを消す</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（半径5m以内）を25 82 -2188.5へ移動</li></ol>

<h2 id="c1190">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (47, 66, -2187)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-1-0-1 ~ ~ ~-3 /execute @r[type=AreaEffectCloud,dz=-2,c=1] ~ ~ ~ /execute @e[type=AreaEffectCloud,dz=-2,c=3] ~ ~ ~ /tp @a[47,67,-2192,dz=6,c=1] ~ ~ ~-2</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-1-0-1）の位置（~ ~ ~-3）で：ランダムなプレイヤー（AreaEffectCloud、1体、範囲内）の位置で：エンティティ（AreaEffectCloud、3体、範囲内）の位置で：プレイヤー全員（1体、範囲内）を~ ~ ~-2へ移動</li></ol>

<h2 id="c1181">scoreboard・tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (24, 76, -2194)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @a[r=5,c=3] add TAC</code></td></tr><tr><td>2</td><td></td><td><code>/tp @a[r=5,c=3] 25 82 -2188.5</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径5m以内、3体）にタグ TAC を付ける</li><li>プレイヤー全員（半径5m以内、3体）を25 82 -2188.5へ移動</li></ol>

<h2 id="c21">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-4, 80, -2173)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1180">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (11, 81, -2203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~1 ~5 ~2 air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~1 ~5 ~2にairを置く</li></ol>

<h2 id="c1183">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (7, 81, -2186)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1192">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (26, 85, -2166)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1182">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (67, 86, -2197)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c18">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-3, 86, -2190)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c15">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-10, 96, -2198)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1188">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (16, 96, -2186)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1193">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (21, 96, -2172)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c20">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-6, 96, -2163)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1184">「扉が半分開いた。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (6, 103, -2178)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 18 99 -2210 18 98 -2209 minecraft:air</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @a {&quot;text&quot;:&quot;扉が半分開いた。&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>18 99 -2210〜18 98 -2209をairで埋める</li><li>プレイヤー全員に「扉が半分開いた。」と表示<div class="mcpv">扉が半分開いた。</div></li></ol>

<h2 id="c1168">「扉が半分開いた。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (26, 105, -2229)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 16 98 -2209 16 99 -2210 minecraft:air</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @a {&quot;text&quot;:&quot;扉が半分開いた。&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>16 98 -2209〜16 99 -2210をairで埋める</li><li>プレイヤー全員に「扉が半分開いた。」と表示<div class="mcpv">扉が半分開いた。</div></li></ol>

<h2 id="c1179">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (52, 112, -2217)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック§a§l⇞⇞UPGRADED⇞⇞,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.2439d}],PersistenceRequired:true}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1165">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (10, 113, -2240)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 10 114 -2236 10 114 -2236 minecraft:cauldron 3 replace minecraft:cauldron 2</code></td></tr><tr><td>2</td><td></td><td><code>/fill 10 114 -2236 10 114 -2236 minecraft:cauldron 2 replace minecraft:cauldron 1</code></td></tr><tr><td>3</td><td></td><td><code>/fill 10 114 -2236 10 114 -2236 minecraft:cauldron 1 replace minecraft:cauldron 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>10 114 -2236〜10 114 -2236をcauldronで埋める（cauldronだけ）</li><li>10 114 -2236〜10 114 -2236をcauldronで埋める（cauldronだけ）</li><li>10 114 -2236〜10 114 -2236をcauldronで埋める（cauldronだけ）</li></ol>

<h2 id="c1171">setblock・summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (16, 114, -2231)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 16 116 -2230 minecraft:air</code></td></tr><tr><td>2</td><td></td><td><code>/summon FallingSand 16 116 -2230 {Block:&quot;minecraft:anvil&quot;,Time:1}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>16 116 -2230にairを置く</li><li>FallingSandを16 116 -2230に出す</li></ol>

<h2 id="c1177">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (26, 114, -2213)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c459">summon・clone</a> <small>(-1910,5,-98)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1910 5 -98 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1910 5 -98）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1166">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (9, 115, -2239)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/fill 10 114 -2236 10 114 -2236 minecraft:cauldron 1 replace minecraft:cauldron 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>10 114 -2236〜10 114 -2236をcauldronで埋める（cauldronだけ）</li></ol>

<h2 id="c14">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-5, 115, -2215)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~-2 ~-1 ~-1 ~ ~-1 ~1 ~-2 ~1 ~-1 masked</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-2 ~-1 ~-1〜~ ~-1 ~1を~-2 ~1 ~-1へ写す</li></ol>

<h2 id="c1185">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (17, 128, -2187)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c19">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-8, 128, -2178)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1194">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (30, 146, -2167)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1170">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (21, 152, -2237)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1169">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (24, 152, -2234)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c1167">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (24, 161, -2232)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c17">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-14, 209, -2197)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<h2 id="c16">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-13, 234, -2203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ ~2 ~ {Block:&quot;minecraft:skull&quot;,Data:1b,TileEntityData:{Rot:0b,Owner:{Name:&quot;MHF_Chest&quot;,Id:&quot;73d4e068-3a6d-4c8b-8f85-3323546955c4&quot;,Properties:{textures:[{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NTc3Mzk1OTkyNDksInByb2ZpbGVJZCI6IjczZDRlMDY4M2E2ZDRjOGI4Zjg1MzMyMzU0Njk1NWM0IiwicHJvZmlsZU5hbWUiOiJNSEZfQ2hlc3QiLCJzaWduYXR1cmVSZXF1aXJlZCI6dHJ1ZSwidGV4dHVyZXMiOnsiU0tJTiI6eyJ1cmwiOiJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzZmNjhkNTA5YjVkMTY2OWI5NzFkZDFkNGRmMmU0N2UxOWJjYjFiMzNiZjFhN2ZmMWRkYTI5YmZjNmY5ZWJmIn19fQ==&quot;,Signature:&quot;m2RziuTQMmZsP8FxZiVzKKRvJ1/EtQk2tyw5JFU9zlymJse1VYFiRLoOBdnmEApRdup+NWnno3dTY0Rl3rPm+UDuea5MaIo9UmZJnKaBxVtxKkjoPZcOu3DHlBGt43yR26TG6x2Musn12405MQlY8dvl/i0VERkmiBI9Wb9qaFotSGtniv/jjLkJJzbTolnyqBLURmQz/MRz7qyisUEdtPte9mvp+ycJMW+AbIYf4kYHHgCSFOyIoZYMdLke/a40Ni+z76VIuh360WutprrhjT2maTkMTS7daoh/d/Ji+5nTlFrJB820nqYSBn/VVWYpJzHDYD8I2ii1NiataJHq1gP6shNGLgS7kMjp0YsoPBhf4nGAhznvk1+um5vpShvWLWnFCL6r+uhg7UW/wuGojzWFljuhzoBIV1zHzf7mkPbC86/5W0kLIMz49FSoPISGp07y7fTvftgL/mzsOxPDcHLZ4jWGBwmvHLlnYpaYBSVbgNKhbYLx0gkv7F0zIvzrKn2mxLUlywAOqnC+PBJZucdD8fDlRkoO5PzTaWbOClnWta0bvC8XWG4YuGZhQDlLExxFo/WqIUsk6gPRLuLAdZeuYoxnc97px0w6QYxF2CjcSnC3c7iie+YBszAQuADH6ctb6HDFUZGijCcrBQkuYMkzyltUqmRyCxcN7y+mKt4=&quot;}]}},SkullType:3b},Time:1,Passengers:[{id:&quot;FallingSand&quot;,Block:&quot;minecraft:trapped_chest&quot;,DropItem:false},{id:Silverfish,CustomName:シミック,CustomNameVisible:true,Health:439f,Attributes:[{Name:&quot;generic.maxHealth&quot;,Base:439d},{Name:&quot;generic.attackDamage&quot;,Base:43.9d},{Name:&quot;generic.armor&quot;,Base:43.9d},{Name:&quot;generic.followRange&quot;,Base:43.9d},{Name:&quot;generic.knockbackResistance&quot;,Base:0.439d},{Name:&quot;generic.movementSpeed&quot;,Base:0.1439d}],PersistenceRequired:true,DeathLootTable:&quot;usb:entities/table/mob4&quot;}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ ~2 ~に出す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
