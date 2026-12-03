---
layout: tusbneo
title: "地下世界 (Underworld)：小さな仕掛け"
description: "地下世界 (Underworld)：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 地下世界 (Underworld)：小さな仕掛け</div>

# 地下世界 (Underworld)：小さな仕掛け

チェーン 38 本・コマンド 48 個。

<ul class="toc"><li><a href="#c1386">execute</a></li><li><a href="#c1251">give</a></li><li><a href="#c1384">execute</a></li><li><a href="#c1383">execute</a></li><li><a href="#c1252">「奈落へ繋がる大穴」</a></li><li><a href="#c1385">summon・fill</a></li><li><a href="#c1275">gateway</a></li><li><a href="#c1272">setblock</a></li><li><a href="#c1273">clone</a></li><li><a href="#c1271">clone</a></li><li><a href="#c1274">「★ ✨✨醸造台のリセットをしました」</a></li><li><a href="#c1276">fill</a></li><li><a href="#c1277">fill</a></li><li><a href="#c1317">give</a></li><li><a href="#c1378">testforblocks</a></li><li><a href="#c1377">testforblocks</a></li><li><a href="#c1382">testforblocks</a></li><li><a href="#c1381">testforblocks</a></li><li><a href="#c1380">testforblocks</a></li><li><a href="#c1379">testforblocks</a></li><li><a href="#c1254">give</a></li><li><a href="#c1253">give</a></li><li><a href="#c1269">give</a></li><li><a href="#c1264">give</a></li><li><a href="#c1260">give</a></li><li><a href="#c1262">give</a></li><li><a href="#c1261">give</a></li><li><a href="#c1263">give</a></li><li><a href="#c1257">give</a></li><li><a href="#c1255">give</a></li><li><a href="#c1258">give</a></li><li><a href="#c1256">give</a></li><li><a href="#c1270">fill</a></li><li><a href="#c1265">give</a></li><li><a href="#c1267">replaceitem</a></li><li><a href="#c1259">blockdata</a></li><li><a href="#c1266">空</a></li><li><a href="#c1268">replaceitem</a></li></ul>

<h2 id="c1386">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1287, 95, 209)</td></tr><tr><td>先頭</td><td>リピート・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/execute @e[r=40,type=ThrownPotion] ~ ~-4 ~ /summon Creeper ~ ~1 ~ {CustomName:&quot;分隊支援火器&quot;,Tags:[&quot;TypeChecked&quot;],ExplosionRadius:1,Fuse:-1,Silent:1,ActiveEffects:[{Id:14,Amplifier:0,Duration:20}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（半径40m以内、ThrownPotion）の位置（~ ~-4 ~）で：Creeperを~ ~1 ~に出す（名前「分隊支援火器」）</li></ol>

<h2 id="c1251">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (872, 0, 287)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:red_flower 64 0 {ench:[0:{lvl:0,id:1s}],RepairCost:1000000000,display:{Lore:[0:&quot;生命力がとても強い花。&quot;],Name:&quot;不屈の花&quot;}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにred_flower×64（「不屈の花」）</li></ol>

<h2 id="c1384">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1263, 2, 209)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c465">summon・clone</a> <small>(-1920,5,-98)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1920 5 -98 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1920 5 -98）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1383">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1050, 5, 41)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c473">summon・clone</a> <small>(-1920,4,-98)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1920 4 -98 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1920 4 -98）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1252">「奈落へ繋がる大穴」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (881, 9, 297)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @p 1354 209 -224</code></td></tr><tr><td>2</td><td></td><td><code>/title @p times 20 100 20</code></td></tr><tr><td>3</td><td></td><td><code>/title @p subtitle {&quot;text&quot;:&quot;\u5948\u843d\u3078\u7e4b\u304c\u308b\u5927\u7a74&quot;}</code></td></tr><tr><td>4</td><td></td><td><code>/title @p title {&quot;text&quot;:&quot;\u5927\u65ad\u5c64&quot;,&quot;color&quot;:&quot;dark_purple&quot;}</code></td></tr><tr><td>5</td><td></td><td><code>/playsound entity.elder_guardian.ambient master @a[c=1] ~ ~ ~ 4 0.5 0</code></td></tr><tr><td>6</td><td></td><td><code>/gamemode adventure @p</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーを1354 209 -224へ移動</li><li>最寄りのプレイヤーに副題で「奈落へ繋がる大穴」<div class="mcpv">奈落へ繋がる大穴</div></li><li>最寄りのプレイヤーに大きく「大断層」<div class="mcpv"><span class="mc-dark_purple">大断層</span></div></li><li>音 entity.elder_guardian.ambient を鳴らす</li><li>最寄りのプレイヤーのモードをadventureに</li></ol>

<h2 id="c1385">summon・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1287, 69, 209)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon Witch ~ ~5 ~ {CustomName:&quot;試作兵器ムエタイY&quot;,Passengers:[{id:&quot;MinecartSpawner&quot;,Invulnerable:1b,CustomDisplayTile:1b,DisplayTile:tnt,DisplayOffset:10,SpawnData:{id:&quot;Villager&quot;,Profession:0,Health:0.0f,Passengers:[{id:&quot;Bat&quot;,Attributes:[{Name:generic.maxHealth,Base:100}],Health:100.0f,Passengers:[{id:&quot;Creeper&quot;,CustomName:&quot;メイトリクスの筋肉式爆撃訓練&quot;,CustomNameVisible:1b,ExplosionRadius:5,NoGravity:1b,ArmorItems:[{},{},{},{id:iron_helmet,Count:1,tag:{ench:[{id:0,lvl:20}]}}],ArmorDropChances:[0.0F,0.0F,0.0F,0.0F],Attributes:[{Name:generic.maxHealth,Base:500d}],Health:500.0f,Silent:1b,ActiveEffects:[{Id:14,Amplifier:127,Duration:1200000,ShowParticles:0b}],Passengers:[{id:&quot;MinecartSpawner&quot;,CustomName:&quot;メイトリクスの筋肉式狙撃訓練&quot;,CustomNameVisible:1b,Tags:[&quot;TypeChecked&quot;,&quot;FloatingRequired&quot;],SpawnPotentials:[0:{Entity:{Motion:[0:-1.0d,1:0.5d,2:0.0d],Potion:{Count:1b,id:&quot;minecraft:splash_potion&quot;,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:20,Id:7b,Amplifier:1b}]},Damage:0s},id:&quot;ThrownPotion&quot;},Weight:100},1:{Entity:{Motion:[0:-1.0d,1:0.5d,2:1.0d],Potion:{Count:1b,id:&quot;minecraft:splash_potion&quot;,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:20,Id:7b,Amplifier:3b}]},Damage:0s},id:&quot;ThrownPotion&quot;},Weight:1},2:{Entity:{Motion:[0:0.0d,1:0.5d,2:1.0d],Potion:{Count:1b,id:&quot;minecraft:splash_potion&quot;,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:100,Id:25b,Amplifier:20b}]},Damage:0s},id:&quot;ThrownPotion&quot;},Weight:10},3:{Entity:{Motion:[0:1.0d,1:0.5d,2:1.0d],Potion:{Count:1b,id:&quot;minecraft:splash_potion&quot;,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:200,Id:15b,Amplifier:3b}]},Damage:0s},id:&quot;ThrownPotion&quot;},Weight:10},4:{Entity:{Motion:[0:1.0d,1:0.5d,2:0.0d],Potion:{Count:1b,id:&quot;minecraft:splash_potion&quot;,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:600,Id:17b,Amplifier:100b}]},Damage:0s},id:&quot;ThrownPotion&quot;},Weight:10}],     SpawnCount:5s,     SpawnRange:10s,     MaxNearbyEntities:999s,     RequiredPlayerRange:16s,     Delay:-1s,     MinSpawnDelay:20s,     MaxSpawnDelay:30s,Invulnerable:1b,CustomDisplayTile:1b,DisplayTile:tnt,DisplayOffset:-15}]}]}]}}],CustomNameVisible:1b,Tags:[&quot;SkillMob&quot;,&quot;Magma&quot;,&quot;CooldownRequiredLong&quot;,&quot;WarpOnly&quot;],PortalCooldown:4800,NoGravity:1b,ArmorItems:[{id:spider_eye,Count:1b,tag:{AttributeModifiers:[{AttributeName:&quot;generic.attackDamage&quot;,Name:&quot;generic.attackDamage&quot;,Amount:3,Operation:1,UUIDLeast:159333,UUIDMost:234333,Slot:&quot;offhand&quot;}],display:{Name:&quot;キノコの破片(偽)&quot;}}},{},{},{id:iron_helmet,Count:1b,tag:{ench:[{id:0s,lvl:20s},{id:4,lvl:10}]}}],ArmorDropChances:[2.0F,2.0F,2.0F,2.0F],Attributes:[{Name:generic.maxHealth,Base:100d},{Name:generic.knockbackResistance,Base:1d}],NoGravity:1b,Health:100.0f,PersistenceRequired:1b,Glowing:1b,Team:&quot;boss&quot;}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/fill ~ ~ ~ ~ ~-1 ~ minecraft:air</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/setblock 1287 95 209 minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>Witchを~ ~5 ~に出す（名前「試作兵器ムエタイY」）</li><li><b>（前が成功した時だけ）</b>~ ~ ~〜~ ~-1 ~をairで埋める</li><li><b>（前が成功した時だけ）</b>1287 95 209にairを置く</li></ol>

<h2 id="c1275">gateway</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1405, 109, -228)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 1356 200 -226 minecraft:end_gateway 0 replace {ExactTeleport:true,ExitPortal:{X:1405 ,Y:100 ,Z:-232 },Age:-9223372036854775808l}</code></td></tr><tr><td>2</td><td></td><td><code>/say 地下世界初期地点にポータルが出現した！</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1356 200 -226にend_gatewayを置く</li><li>チャットに「地下世界初期地点にポータルが出現した！」</li></ol>

<h2 id="c1272">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1337, 131, -231)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 1335 133 -230 minecraft:brewing_stand</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1335 133 -230にbrewing_standを置く</li></ol>

<h2 id="c1273">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1329, 131, -230)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g4.html#c1303">testforblocks・clone</a> <small>(1353,204,-65)</small><br><a href="cmd_g4.html#c1304">testforblocks・clone</a> <small>(1349,204,-65)</small><br><a href="cmd_g4.html#c1305">testforblocks・clone</a> <small>(1349,204,-69)</small><br><a href="cmd_g4.html#c1306">testforblocks・clone</a> <small>(1345,204,-65)</small><br><a href="cmd_g4.html#c1307">testforblocks・clone</a> <small>(1349,204,-73)</small><br><a href="cmd_g4.html#c1308">testforblocks・clone</a> <small>(1345,204,-69)</small><br><a href="cmd_g4.html#c1310">testforblocks・clone</a> <small>(1345,204,-71)</small><br><a href="cmd_g4.html#c1311">testforblocks・clone</a> <small>(1345,204,-73)</small><br><a href="cmd_g4.html#c1312">testforblocks・clone</a> <small>(1349,204,-68)</small><br><a href="cmd_g4.html#c1313">testforblocks・clone</a> <small>(1345,204,-66)</small><br><a href="cmd_g4.html#c1314">testforblocks・clone</a> <small>(1345,204,-68)</small><br><a href="cmd_g4.html#c1315">testforblocks・clone</a> <small>(1345,204,-70)</small><br><a href="cmd_g4.html#c1316">testforblocks・clone</a> <small>(1345,204,-72)</small><br><a href="cmd_g4.html#c1318">testforblocks・clone</a> <small>(1349,204,-61)</small><br><a href="cmd_g4.html#c1319">testforblocks・clone</a> <small>(1345,204,-57)</small><br><a href="cmd_g4.html#c1320">testforblocks・clone</a> <small>(1345,204,-61)</small><br><a href="cmd_g4.html#c1321">testforblocks・clone</a> <small>(1357,204,-52)</small><br><a href="cmd_g4.html#c1322">testforblocks・clone</a> <small>(1357,204,-56)</small><br><a href="cmd_g4.html#c1323">testforblocks・clone</a> <small>(1353,204,-52)</small><br><a href="cmd_g4.html#c1324">testforblocks・clone</a> <small>(1357,204,-60)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone 1342 208 -43 1342 208 -43 1342 208 -43 filtered force minecraft:command_block</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone 1369 204 -44 1345 204 -73 1345 204 -73 filtered force minecraft:command_block 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1342 208 -43〜1342 208 -43を1342 208 -43へ写す</li><li><b>（前が成功した時だけ）</b>1369 204 -44〜1345 204 -73を1345 204 -73へ写す</li></ol>

<h2 id="c1271">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1335, 131, -230)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g9.html#c1278">testforblocks・clone</a> <small>(1345,203,-98)</small><br><a href="cmd_g9.html#c1279">testforblocks・clone</a> <small>(1345,203,-100)</small><br><a href="cmd_g9.html#c1280">testforblocks・clone</a> <small>(1345,203,-99)</small><br><a href="cmd_g9.html#c1281">testforblocks・clone</a> <small>(1345,203,-102)</small><br><a href="cmd_g9.html#c1282">testforblocks・clone</a> <small>(1345,203,-101)</small><br><a href="cmd_g9.html#c1283">testforblocks・clone</a> <small>(1345,203,-104)</small><br><a href="cmd_g9.html#c1284">testforblocks・clone</a> <small>(1345,203,-103)</small><br><a href="cmd_g9.html#c1285">コマンドブロック1</a> <small>(1342,207,-81)</small><br><a href="cmd_g9.html#c1287">testforblocks・clone</a> <small>(1345,203,-88)</small><br><a href="cmd_g9.html#c1288">testforblocks・clone</a> <small>(1345,203,-90)</small><br><a href="cmd_g9.html#c1289">testforblocks・clone</a> <small>(1345,203,-92)</small><br><a href="cmd_g9.html#c1290">testforblocks・clone</a> <small>(1345,203,-94)</small><br><a href="cmd_g9.html#c1291">testforblocks・clone</a> <small>(1345,203,-96)</small><br><a href="cmd_g9.html#c1292">testforblocks・clone</a> <small>(1345,203,-83)</small><br><a href="cmd_g9.html#c1293">testforblocks・clone</a> <small>(1345,203,-85)</small><br><a href="cmd_g9.html#c1294">testforblocks・clone</a> <small>(1345,203,-87)</small><br><a href="cmd_g9.html#c1295">testforblocks・clone</a> <small>(1345,203,-91)</small><br><a href="cmd_g9.html#c1296">testforblocks・clone</a> <small>(1345,203,-93)</small><br><a href="cmd_g9.html#c1297">testforblocks・clone</a> <small>(1345,203,-95)</small><br><a href="cmd_g9.html#c1298">testforblocks・clone</a> <small>(1345,203,-82)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone 1342 207 -81 1342 207 -81 1342 207 -81 filtered force minecraft:command_block</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone 1370 203 -82 1345 203 -111 1345 203 -111 filtered force minecraft:command_block 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1342 207 -81〜1342 207 -81を1342 207 -81へ写す</li><li><b>（前が成功した時だけ）</b>1370 203 -82〜1345 203 -111を1345 203 -111へ写す</li></ol>

<h2 id="c1274">「★ ✨✨醸造台のリセットをしました」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1337, 132, -230)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tellraw @a [&quot;&quot;,{&quot;text&quot;:&quot;★ ✨✨醸造台のリセットをしました&quot;}]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員に「★ ✨✨醸造台のリセットをしました」と表示<div class="mcpv">★ ✨✨醸造台のリセットをしました</div></li></ol>

<h2 id="c1276">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1328, 133, -224)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 1328 133 -227 1330 134 -227 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1328 133 -227〜1330 134 -227をairで埋める</li></ol>

<h2 id="c1277">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1334, 133, -224)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 1334 133 -227 1336 134 -227 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1334 133 -227〜1336 134 -227をairで埋める</li></ol>

<h2 id="c1317">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1360, 202, -79)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>give @p minecraft:chest 1 0 {RepairCost:0,BlockEntityTag:{CustomName:&quot;序盤作成難易度緩和/スタック&quot;,Items:[0:{Slot:0b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{Potion:&quot;strong_regeneration&quot;,HideFlags:33,display:{Name:&quot;§c§l紅茶&quot;}},Damage:0s},1:{Slot:1b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:1,Id:6b,Amplifier:1b},1:{ShowParticles:1b,Duration:8,Id:23b,Amplifier:0b}],HideFlags:33,display:{Lore:[0:&quot;§6みそすーぷ&quot;],Name:&quot;§6§l味噌汁&quot;}},Damage:0s},2:{Slot:2b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{Duration:1800,Id:3,Amplifier:0},1:{Duration:100,Id:9,Amplifier:0},2:{Duration:20,Id:14,Amplifier:1}],HideFlags:33,display:{Lore:[0:&quot;§aMP§fが回復し、少しだけ§a採掘§fが早くなる§cお酒。&quot;,1:&quot;§fキューバ独立を支援するアメリカ陸軍&quot;,2:&quot;§f通信部隊ラッセル大尉のレシピで&quot;,3:&quot;§f彼の乾杯の言葉「§cCuba Libre§f」&quot;,4:&quot;§f（キューバの自由のために）が§bカクテル§f名の由来。&quot;,5:&quot;§e§lCheers！my crew.TUSB Libre！&quot;],Name:&quot;§c§lキューバリブレ&quot;}},Damage:0s},3:{Slot:3b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{Duration:1800,Id:1},1:{Duration:300,Id:2},2:{Duration:4,Id:6,Amplifier:0},3:{Duration:200,Id:9},4:{Duration:1800,Id:12},5:{Duration:1800,Id:13}],Potion:&quot;water&quot;,HideFlags:32,display:{Lore:[0:&quot;§6電気が珍しかった§e明治時代§6に誕生したブランデー。&quot;,1:&quot;§6アルコール度数が45度と当時にしては高く&quot;,2:&quot;§6口の中が§eしびれる§6状態と、§6§n§l電気§6で§eしびれる§6イメージが&quot;,3:&quot;§6一致していたため&quot;,4:&quot;§eハイカラ§6な飲み物として人気を博した。&quot;,5:&quot;§7体力を一列程度回復し&quot;,6:&quot;§73分間消えない火炎耐性と水中呼吸を得る。&quot;],Name:&quot;§e§n§l偽・§6§n§lデンキブラン&quot;}},Damage:0s},4:{Slot:4b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:1b,Duration:200,Id:10b,Amplifier:2b},1:{ShowParticles:1b,Duration:200,Id:11b,Amplifier:4b},2:{ShowParticles:1b,Duration:300,Id:2b,Amplifier:10b},3:{ShowParticles:1b,Duration:300,Id:8b,Amplifier:-10b},4:{ShowParticles:1b,Duration:300,Id:4b,Amplifier:10b},5:{ShowParticles:1b,Duration:200,Id:5b,Amplifier:1b},6:{ShowParticles:1b,Duration:0,Id:12b,Amplifier:-100b}],HideFlags:32,display:{Lore:[0:&quot;§2§o即効性の§4§m飲める劇§2§o薬。&quot;,1:&quot;§2§o10秒間肉体を再生・活性化させ、&quot;,2:&quot;§2§o痛みを感じなくさせる。&quot;,3:&quot;§2§oただし、15秒間行動出来ない。&quot;,4:&quot;§6§l宣伝：§e§lバリキドリンクで！&quot;,5:&quot;§6§l宣伝：§e§l今夜もパーティ！パーティー！&quot;,6:&quot;§0§lﾋﾞｮｳｷ、ﾄｼﾖﾘ、ﾖﾛｼｻﾝ、ﾋﾞｮｳｷ、ﾄｼﾖﾘ、ﾖﾛｼｻﾝ&quot;],Name:&quot;§e§lバリキドリンク&quot;}},Damage:0s},5:{Slot:5b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:1b,Duration:1200,Id:13b,Amplifier:1b},1:{ShowParticles:1b,Duration:1200,Id:1b,Amplifier:1b},2:{ShowParticles:1b,Duration:1200,Id:8b,Amplifier:1b},3:{ShowParticles:1b,Duration:1200,Id:17b,Amplifier:0b}],HideFlags:32,display:{Lore:[0:&quot;§3§o飲むと水中で呼吸する事が出来、&quot;,1:&quot;§3§o速度及びジャンプ力が上昇するが、&quot;,2:&quot;§3§o欠点として空腹になる。&quot;],Name:&quot;§b魚のキモチ&quot;}},Damage:0s},6:{Slot:6b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:1b,Duration:0,Id:25b,Amplifier:-128b},1:{ShowParticles:1b,Duration:0,Id:26b,Amplifier:105b},2:{ShowParticles:0b,Duration:1,Id:17b,Amplifier:127b},3:{ShowParticles:0b,Duration:600,Id:23b,Amplifier:0b}],HideFlags:32,display:{Lore:[0:&quot;§c§lスイカ§dの成分を凝縮したジュース。&quot;,1:&quot;§6腹を満たす§d他、&quot;,2:&quot;§b空腹を治す§d効能がある。&quot;],Name:&quot;§c§lスイカジュース&quot;}},Damage:0s},7:{Slot:7b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:1,Id:6b,Amplifier:0b},1:{ShowParticles:1b,Duration:0,Id:12b,Amplifier:0b}],HideFlags:32,display:{Lore:[0:&quot;§6心が温まるスープ。&quot;,1:&quot;§6飲むとHPが回復する。&quot;],Name:&quot;§e§lコーンスープ&quot;}},Damage:0s},8:{Slot:8b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:1,Id:6b,Amplifier:2b},1:{ShowParticles:1b,Duration:0,Id:13b,Amplifier:127b},2:{ShowParticles:1b,Duration:0,Id:25b,Amplifier:-128b}],HideFlags:32,display:{Lore:[0:&quot;§6ｺｰﾝｽｰﾌﾟにﾊﾟﾝﾌﾟｷﾝを加え&quot;,1:&quot;§6回復量が増加したもの。&quot;],Name:&quot;§e§lパンプキンスープ&quot;}},Damage:0s},9:{Slot:9b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:1b,Duration:1200,Id:1b,Amplifier:2b},1:{ShowParticles:1b,Duration:1200,Id:8b,Amplifier:2b},2:{ShowParticles:1b,Duration:1200,Id:10b,Amplifier:0b},3:{ShowParticles:1b,Duration:0,Id:12b,Amplifier:-100b}],HideFlags:32,HideFlag:0,display:{Lore:[0:&quot;§6§o飲み薬。これを飲んだ者は、&quot;,1:&quot;§6§o跳躍力と速度が上がり、&quot;,2:&quot;§6§o傷の直りが早くなる体に生まれ変わる。&quot;],Name:&quot;§e黄金蜂蜜酒&quot;}},Damage:0s},10:{Slot:10b,id:&quot;minecraft:lingering_potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:0,Id:1b,Amplifier:0b},1:{ShowParticles:0b,Duration:0,Id:2b,Amplifier:127b},2:{ShowParticles:0b,Duration:0,Id:3b,Amplifier:0b},3:{ShowParticles:0b,Duration:0,Id:4b,Amplifier:127b},4:{ShowParticles:0b,Duration:0,Id:5b,Amplifier:0b},5:{ShowParticles:0b,Duration:0,Id:8b,Amplifier:0b},6:{ShowParticles:0b,Duration:0,Id:9b,Amplifier:127b},7:{ShowParticles:0b,Duration:0,Id:10b,Amplifier:0b},8:{ShowParticles:0b,Duration:0,Id:11b,Amplifier:0b},9:{ShowParticles:0b,Duration:0,Id:12b,Amplifier:0b},10:{ShowParticles:0b,Duration:0,Id:13b,Amplifier:0b},11:{ShowParticles:0b,Duration:0,Id:15b,Amplifier:127b},12:{ShowParticles:0b,Duration:0,Id:16b,Amplifier:0b},13:{ShowParticles:0b,Duration:0,Id:17b,Amplifier:127b},14:{ShowParticles:1b,Duration:0,Id:18b,Amplifier:127b},15:{ShowParticles:0b,Duration:0,Id:19b,Amplifier:127b},16:{ShowParticles:0b,Duration:0,Id:20b,Amplifier:127b},17:{ShowParticles:0b,Duration:0,Id:22b,Amplifier:0b},18:{ShowParticles:0b,Duration:0,Id:24b,Amplifier:127b},19:{ShowParticles:0b,Duration:0,Id:25b,Amplifier:0b},20:{ShowParticles:0b,Duration:0,Id:26b,Amplifier:0b},21:{ShowParticles:0b,Duration:0,Id:27b,Amplifier:127b}],HideFlags:32,display:{Lore:[0:&quot;§6毒を以て毒を制すというコンセプトで&quot;,1:&quot;§6作られたポーション。解毒薬の上位互換で&quot;,2:&quot;§6マイナス効果のみを除去する。&quot;],Name:&quot;§e§lノンデメリット&quot;}},Damage:0s},11:{Slot:11b,id:&quot;minecraft:lingering_potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:0,Id:1b,Amplifier:127b},1:{ShowParticles:0b,Duration:0,Id:2b,Amplifier:127b},2:{ShowParticles:0b,Duration:0,Id:3b,Amplifier:127b},3:{ShowParticles:0b,Duration:0,Id:4b,Amplifier:127b},4:{ShowParticles:0b,Duration:0,Id:5b,Amplifier:127b},5:{ShowParticles:0b,Duration:0,Id:8b,Amplifier:127b},6:{ShowParticles:0b,Duration:0,Id:9b,Amplifier:127b},7:{ShowParticles:0b,Duration:0,Id:10b,Amplifier:127b},8:{ShowParticles:0b,Duration:0,Id:11b,Amplifier:127b},9:{ShowParticles:0b,Duration:0,Id:12b,Amplifier:127b},10:{ShowParticles:0b,Duration:0,Id:13b,Amplifier:127b},11:{ShowParticles:0b,Duration:0,Id:15b,Amplifier:127b},12:{ShowParticles:0b,Duration:0,Id:16b,Amplifier:127b},13:{ShowParticles:0b,Duration:0,Id:17b,Amplifier:127b},14:{ShowParticles:1b,Duration:0,Id:18b,Amplifier:127b},15:{ShowParticles:0b,Duration:0,Id:19b,Amplifier:127b},16:{ShowParticles:0b,Duration:0,Id:20b,Amplifier:127b},17:{ShowParticles:0b,Duration:0,Id:22b,Amplifier:127b},18:{ShowParticles:0b,Duration:0,Id:24b,Amplifier:127b},19:{ShowParticles:0b,Duration:0,Id:25b,Amplifier:127b},20:{ShowParticles:0b,Duration:0,Id:26b,Amplifier:127b},21:{ShowParticles:0b,Duration:0,Id:27b,Amplifier:127b}],HideFlags:32,display:{Lore:[0:&quot;§3毒を以て毒を制すというコンセプトで&quot;,1:&quot;§3作られたポーション。&quot;],Name:&quot;§f解毒薬&quot;}},Damage:0s}],id:&quot;Chest&quot;,Lock:&quot;&quot;},display:{Lore:[0:&quot;(+NBT)&quot;],Name:&quot;序盤&quot;}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにchest×1（「序盤作成難易度緩和/スタック」）</li></ol>

<h2 id="c1378">testforblocks</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1371, 204, -15)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~ ~1 ~ ~ ~1 ~ 1116 5 21</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~が1116 5 21と同じか調べる</li></ol>

<h2 id="c1377">testforblocks</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1374, 204, -15)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~ ~1 ~ ~ ~1 ~ 1116 5 21</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~が1116 5 21と同じか調べる</li></ol>

<h2 id="c1382">testforblocks</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1377, 204, -15)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~ ~1 ~ ~ ~1 ~ 1116 5 21</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~が1116 5 21と同じか調べる</li></ol>

<h2 id="c1381">testforblocks</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1380, 204, -15)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~ ~1 ~ ~ ~1 ~ 1116 5 21</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~が1116 5 21と同じか調べる</li></ol>

<h2 id="c1380">testforblocks</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1383, 204, -15)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~ ~1 ~ ~ ~1 ~ 1116 5 21</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~が1116 5 21と同じか調べる</li></ol>

<h2 id="c1379">testforblocks</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1386, 204, -15)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testforblocks ~ ~1 ~ ~ ~1 ~ 1116 5 21</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~〜~ ~1 ~が1116 5 21と同じか調べる</li></ol>

<h2 id="c1254">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1415, 238, -259)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:bread 1 0 {ench:[{id:2s,lvl:13}],display:{Name:&quot;§b行動食4号&quot;,Lore:[&quot;§7壁の味がする......。&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにbread×1（「§b行動食4号」）</li></ol>

<h2 id="c1253">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1415, 238, -257)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:dragon_breath 1 0 {ench:[{id:51s,lvl:2147483647}],display:{Name:&quot;§b§km§a§ka§9§kd§8§ke§7§ki§6§kn§0§k-§bニルフォント§0§k-§6§ka§7§kb§8§ky§9§ks§a§ks&quot;,Lore:[&quot;§7一級遺物&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにdragon_breath×1（「§b§km§a§ka§9§kd§8§ke§7§ki§6§kn§0§k-§bニルフォント§0§k-§6§ka§7§kb§8§ky§9§ks§a§ks」）</li></ol>

<h2 id="c1269">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1408, 238, -255)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:torch 16 0 {ench:[],RepairCost:1000000000,HideFlags:16,display:{Lore:[0:&quot;§rアドベンチャーエリアでも設置できる。&quot;],Name:&quot;§4§lAdv.§f§l肉の灯篭&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:2,Name:&quot;anmin&quot;},1:{UUIDMost:2L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:2,Name:&quot;anmin&quot;}],CanPlaceOn:[0:&quot;stone&quot;,1:&quot;grass&quot;,2:&quot;dirt&quot;,3:&quot;cobblestone&quot;,4:&quot;planks&quot;,5:&quot;sapling&quot;,6:&quot;bedrock&quot;,7:&quot;flowing_water&quot;,8:&quot;water&quot;,9:&quot;flowing_lava&quot;,10:&quot;lava&quot;,11:&quot;sand&quot;,12:&quot;gravel&quot;,13:&quot;gold_ore&quot;,14:&quot;iron_ore&quot;,15:&quot;coal_ore&quot;,16:&quot;log&quot;,17:&quot;leaves&quot;,18:&quot;sponge&quot;,19:&quot;glass&quot;,20:&quot;lapis_ore&quot;,21:&quot;lapis_block&quot;,22:&quot;dispenser&quot;,23:&quot;sandstone&quot;,24:&quot;noteblock&quot;,25:&quot;bed&quot;,26:&quot;golden_rail&quot;,27:&quot;detector_rail&quot;,28:&quot;sticky_piston&quot;,29:&quot;web&quot;,30:&quot;tallgrass&quot;,31:&quot;deadbush&quot;,32:&quot;piston&quot;,33:&quot;piston_head&quot;,34:&quot;wool&quot;,35:&quot;piston_extension&quot;,36:&quot;yellow_flower&quot;,37:&quot;red_flower&quot;,38:&quot;brown_mushroom&quot;,39:&quot;red_mushroom&quot;,40:&quot;gold_block&quot;,41:&quot;iron_block&quot;,42:&quot;double_stone_slab&quot;,43:&quot;stone_slab&quot;,44:&quot;brick_block&quot;,45:&quot;tnt&quot;,46:&quot;bookshelf&quot;,47:&quot;mossy_cobblestone&quot;,48:&quot;obsidian&quot;,49:&quot;torch&quot;,50:&quot;fire&quot;,51:&quot;oak_stairs&quot;,52:&quot;chest&quot;,53:&quot;redstone_wire&quot;,54:&quot;diamond_ore&quot;,55:&quot;diamond_block&quot;,56:&quot;crafting_table&quot;,57:&quot;wheat&quot;,58:&quot;farmland&quot;,59:&quot;furnace&quot;,60:&quot;lit_furnace&quot;,61:&quot;standing_sign&quot;,62:&quot;wooden_door&quot;,63:&quot;ladder&quot;,64:&quot;rail&quot;,65:&quot;stone_stairs&quot;,66:&quot;wall_sign&quot;,67:&quot;lever&quot;,68:&quot;stone_pressure_plate&quot;,69:&quot;iron_door&quot;,70:&quot;wooden_pressure_plate&quot;,71:&quot;redstone_ore&quot;,72:&quot;lit_redstone_ore&quot;,73:&quot;unlit_redstone_torch&quot;,74:&quot;redstone_torch&quot;,75:&quot;stone_button&quot;,76:&quot;snow_layer&quot;,77:&quot;ice&quot;,78:&quot;snow&quot;,79:&quot;cactus&quot;,80:&quot;clay&quot;,81:&quot;reeds&quot;,82:&quot;jukebox&quot;,83:&quot;fence&quot;,84:&quot;pumpkin&quot;,85:&quot;netherrack&quot;,86:&quot;soul_sand&quot;,87:&quot;glowstone&quot;,88:&quot;portal&quot;,89:&quot;lit_pumpkin&quot;,90:&quot;cake&quot;,91:&quot;unpowered_repeater&quot;,92:&quot;powered_repeater&quot;,93:&quot;stained_glass&quot;,94:&quot;trapdoor&quot;,95:&quot;monster_egg&quot;,96:&quot;stonebrick&quot;,97:&quot;brown_mushroom_block&quot;,98:&quot;red_mushroom_block&quot;,99:&quot;iron_bars&quot;,100:&quot;glass_pane&quot;,101:&quot;melon_block&quot;,102:&quot;pumpkin_stem&quot;,103:&quot;melon_stem&quot;,104:&quot;vine&quot;,105:&quot;fence_gate&quot;,106:&quot;brick_stairs&quot;,107:&quot;stone_brick_stairs&quot;,108:&quot;mycelium&quot;,109:&quot;waterlily&quot;,110:&quot;nether_brick&quot;,111:&quot;nether_brick_fence&quot;,112:&quot;nether_brick_stairs&quot;,113:&quot;nether_wart&quot;,114:&quot;enchanting_table&quot;,115:&quot;brewing_stand&quot;,116:&quot;cauldron&quot;,117:&quot;end_portal&quot;,118:&quot;end_portal_frame&quot;,119:&quot;end_stone&quot;,120:&quot;dragon_egg&quot;,121:&quot;redstone_lamp&quot;,122:&quot;lit_redstone_lamp&quot;,123:&quot;double_wooden_slab&quot;,124:&quot;wooden_slab&quot;,125:&quot;cocoa&quot;,126:&quot;sandstone_stairs&quot;,127:&quot;emerald_ore&quot;,128:&quot;ender_chest&quot;,129:&quot;tripwire_hook&quot;,130:&quot;tripwire&quot;,131:&quot;emerald_block&quot;,132:&quot;spruce_stairs&quot;,133:&quot;birch_stairs&quot;,134:&quot;jungle_stairs&quot;,135:&quot;command_block&quot;,136:&quot;beacon&quot;,137:&quot;cobblestone_wall&quot;,138:&quot;flower_pot&quot;,139:&quot;carrots&quot;,140:&quot;potatoes&quot;,141:&quot;wooden_button&quot;,142:&quot;skull&quot;,143:&quot;anvil&quot;,144:&quot;trapped_chest&quot;,145:&quot;light_weighted_pressure_plate&quot;,146:&quot;heavy_weighted_pressure_plate&quot;,147:&quot;unpowered_comparator&quot;,148:&quot;powered_comparator&quot;,149:&quot;daylight_detector&quot;,150:&quot;redstone_block&quot;,151:&quot;quartz_ore&quot;,152:&quot;hopper&quot;,153:&quot;quartz_block&quot;,154:&quot;quartz_stairs&quot;,155:&quot;activator_rail&quot;,156:&quot;dropper&quot;,157:&quot;stained_hardened_clay&quot;,158:&quot;stained_glass_pane&quot;,159:&quot;leaves2&quot;,160:&quot;log2&quot;,161:&quot;acacia_stairs&quot;,162:&quot;dark_oak_stairs&quot;,163:&quot;slime&quot;,164:&quot;barrier&quot;,165:&quot;iron_trapdoor&quot;,166:&quot;prismarine&quot;,167:&quot;sea_lantern&quot;,168:&quot;hay_block&quot;,169:&quot;carpet&quot;,170:&quot;hardened_clay&quot;,171:&quot;coal_block&quot;,172:&quot;packed_ice&quot;,173:&quot;double_plant&quot;,174:&quot;standing_banner&quot;,175:&quot;wall_banner&quot;,176:&quot;daylight_detector_inverted&quot;,177:&quot;red_sandstone&quot;,178:&quot;red_sandstone_stairs&quot;,179:&quot;double_stone_slab2&quot;,180:&quot;stone_slab2&quot;,181:&quot;spruce_fence_gate&quot;,182:&quot;birch_fence_gate&quot;,183:&quot;jungle_fence_gate&quot;,184:&quot;dark_oak_fence_gate&quot;,185:&quot;acacia_fence_gate&quot;,186:&quot;spruce_fence&quot;,187:&quot;birch_fence&quot;,188:&quot;jungle_fence&quot;,189:&quot;dark_oak_fence&quot;,190:&quot;acacia_fence&quot;,191:&quot;spruce_door&quot;,192:&quot;birch_door&quot;,193:&quot;jungle_door&quot;,194:&quot;acacia_door&quot;,195:&quot;dark_oak_door&quot;,196:&quot;end_rod&quot;,197:&quot;chorus_plant&quot;,198:&quot;chorus_flower&quot;,199:&quot;purpur_block&quot;,200:&quot;purpur_pillar&quot;,201:&quot;purpur_stairs&quot;,202:&quot;purpur_double_slab&quot;,203:&quot;purpur_slab&quot;,204:&quot;end_bricks&quot;,205:&quot;beetroots&quot;,206:&quot;grass_path&quot;,207:&quot;end_gateway&quot;,208:&quot;repeating_command_block&quot;,209:&quot;chain_command_block&quot;,210:&quot;frosted_ice&quot;,211:&quot;magma&quot;,212:&quot;nether_wart_block&quot;,213:&quot;red_nether_brick&quot;,214:&quot;bone_block&quot;,215:&quot;structure_void&quot;,216:&quot;observer&quot;,217:&quot;white_shulker_box&quot;,218:&quot;orange_shulker_box&quot;,219:&quot;magenta_shulker_box&quot;,220:&quot;light_blue_shulker_box&quot;,221:&quot;yellow_shulker_box&quot;,222:&quot;lime_shulker_box&quot;,223:&quot;pink_shulker_box&quot;,224:&quot;gray_shulker_box&quot;,225:&quot;light_gray_shulker_box&quot;,226:&quot;cyan_shulker_box&quot;,227:&quot;purple_shulker_box&quot;,228:&quot;blue_shulker_box&quot;,229:&quot;brown_shulker_box&quot;,230:&quot;green_shulker_box&quot;,231:&quot;red_shulker_box&quot;,232:&quot;black_shulker_box&quot;,233:&quot;structure_block&quot;]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにtorch×16（「§4§lAdv.§f§l肉の灯篭」）</li></ol>

<h2 id="c1264">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1415, 238, -255)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:end_crystal 1 0 {display:{Name:&quot;§b奈落の星&quot;,Lore:[&quot;§7深淵に踏み入ることも厭わない勇気ある証&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにend_crystal×1（「§b奈落の星」）</li></ol>

<h2 id="c1260">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1415, 238, -253)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:glowstone_dust 1 0 {display:{Name:&quot;§bエーテルパウダー&quot;,Lore:[&quot;§7粉末状になったエーテル&quot;,&quot;§7不思議な魔力を帯びている&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにglowstone_dust×1（「§bエーテルパウダー」）</li></ol>

<h2 id="c1262">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1410, 238, -251)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:trapped_chest 1 0 {BlockEntityTag:{LootTable:&quot;minecraft:empty&quot;,CustomName:&quot;転移&quot;,id:&quot;Chest&quot;,Lock:&quot;§b§km§a§ka§9§kd§8§ke§7§ki§6§kn§0§k-§bニルフォント§0§k-§6§ka§7§kb§8§ky§9§ks§a§ks&quot;},display:{Lore:[0:&quot;(+NBT)&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにtrapped_chest×1（「転移」）</li></ol>

<h2 id="c1261">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1413, 238, -251)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:potion 1 0 {CustomPotionEffects:[0:{ShowParticles:1b,Duration:0,Id:26b,Amplifier:0b},1:{ShowParticles:0b,Duration:3,Id:14b,Amplifier:1b},2:{ShowParticles:1b,Duration:0,Id:1b,Amplifier:-2b},3:{ShowParticles:0b,Duration:0,Id:2b,Amplifier:-3b},4:{ShowParticles:0b,Duration:3,Id:14b,Amplifier:6b}],HideFlags:32,display:{Lore:[0:&quot;§f祈りの込められた聖なる水。&quot;,1:&quot;§f飲むと死の宣告から回復する。&quot;,2:&quot;&quot;,3:&quot;§7スプラッシュ化不可&quot;],Name:&quot;§f§lホーリーエーテル&quot;}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにpotion×1（「§f§lホーリーエーテル」）</li></ol>

<h2 id="c1263">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1409, 238, -250)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p written_book 1 0 {pages:[&quot;[\&quot;\&quot;,{\&quot;text\&quot;:\&quot;/tp \\u5927\\u65ad\\u5c64\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/tp 1361 250 -255\&quot;}},{\&quot;text\&quot;:\&quot;\\n\&quot;},{\&quot;text\&quot;:\&quot;/tp \\u88cf\\u901a\\u5e38\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/tp -2302 22 -1863\&quot;}},{\&quot;text\&quot;:\&quot;\\n\&quot;},{\&quot;text\&quot;:\&quot;/tp \\u30a2\\u30a4\\u30c6\\u30e0\\u5236\\u4f5c\\u90e8\\u5c4b\&quot;,\&quot;clickEvent\&quot;:{\&quot;action\&quot;:\&quot;run_command\&quot;,\&quot;value\&quot;:\&quot;/tp 1404 238 -255\&quot;}}]&quot;],title:&quot;地下TP本&quot;,author:chika}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにwritten_book×1</li></ol>

<h2 id="c1257">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1410, 246, -259)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:glowstone_dust 1 0 {display:{Name:&quot;§bスプラッシュエーテルパウダー&quot;,Lore:[&quot;§7粉末状になったスプラッシュエーテル&quot;,&quot;§7不思議な魔力を帯びている&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにglowstone_dust×1（「§bスプラッシュエーテルパウダー」）</li></ol>

<h2 id="c1255">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1413, 246, -259)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:glowstone_dust 1 0 {display:{Name:&quot;§bエーテルパウダー&quot;,Lore:[&quot;§7粉末状になったエーテル&quot;,&quot;§7不思議な魔力を帯びている&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにglowstone_dust×1（「§bエーテルパウダー」）</li></ol>

<h2 id="c1258">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1410, 246, -257)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p wooden_pickaxe 1 0 tag:{ench:[],RepairCost:1000000000,display:{Name:&quot;4lAdv.flツルハシ&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:2,Name:&quot;NoATK&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:2,Name:&quot;NoKBR&quot;}],CanDestroy:[0:&quot;minecraft:mob_spawner&quot;,1:&quot;minecraft:torch&quot;,2:&quot;minecraft:web&quot;,3:&quot;minecraft:vine&quot;]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにwooden_pickaxe×1（「4lAdv.flツルハシ」）</li></ol>

<h2 id="c1256">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1413, 246, -257)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:glowstone_dust 1 0 {display:{Name:&quot;§aハイエーテルパウダー&quot;,Lore:[&quot;§7粉末状になったエーテル&quot;,&quot;§7不思議な魔力を帯びている&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにglowstone_dust×1（「§aハイエーテルパウダー」）</li></ol>

<h2 id="c1270">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1410, 246, -255)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill 1334 133 -227 1330 134 -227 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>1334 133 -227〜1330 134 -227をairで埋める</li></ol>

<h2 id="c1265">give</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1413, 246, -255)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p minecraft:glowstone_dust 1 0 {display:{Name:&quot;§cスーパーエーテルパウダー&quot;,Lore:[&quot;§7粉末状になったエーテル&quot;,&quot;§7不思議な魔力を帯びている&quot;]}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーにglowstone_dust×1（「§cスーパーエーテルパウダー」）</li></ol>

<h2 id="c1267">replaceitem</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1413, 246, -252)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/replaceitem entity @p slot.hotbar.0 minecraft:lingering_potion 64 0 {display:{Name:&quot;§a消火投水&quot;,Lore:[&quot;advでの使用が可能&quot;, &quot;炎上ブロックを消化できる&quot;]},HideFlags:33}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーのslot.hotbar.0をlingering_potionにする</li></ol>

<h2 id="c1259">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1407, 246, -250)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {Items:[],id:&quot;Chest&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {Items:[],id:&quot;Chest&quot;} にする</li></ol>

<h2 id="c1266">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1408, 246, -250)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1268">replaceitem</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (1411, 246, -250)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/replaceitem entity @p slot.hotbar.0 minecraft:splash_potion 64 0 {CustomPotionEffects:[0:{ShowParticles:1b,Duration:0,Id:26b,Amplifier:0b},1:{ShowParticles:0b,Duration:3,Id:14b,Amplifier:1b}],HideFlags:33,display:{Lore:[0:&quot;§aマナがちょぴっと詰まった液体。&quot;,1:&quot;§a浴びるとMPが回復する。&quot;,2:&quot;&quot;,],Name:&quot;§2§lスプラッシュエーテル&quot;}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーのslot.hotbar.0をsplash_potionにする</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
