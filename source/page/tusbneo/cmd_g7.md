---
layout: tusbneo
title: "悪夢世界 (DevilWorld)：装置8（「GameMaster:さぁ、ダンスパーティー」）"
description: "悪夢世界 (DevilWorld)：装置8（「GameMaster:さぁ、ダンスパーティー」）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 悪夢世界 (DevilWorld)：装置8（「GameMaster:さぁ、ダンスパーティー」）</div>

# 悪夢世界 (DevilWorld)：装置8（「GameMaster:さぁ、ダンスパーティー」）

チェーン 24 本・コマンド 58 個。

<ul class="toc"><li><a href="#c1498">execute</a></li><li><a href="#c1478">tp</a></li><li><a href="#c1492">setblock</a></li><li><a href="#c1493">setblock</a></li><li><a href="#c1494">setblock</a></li><li><a href="#c1496">「GameMaster: 悪夢を見てるかい？」</a></li><li><a href="#c1483">「GameMasterのゲームモードがクリエイ」</a></li><li><a href="#c1497">setblock</a></li><li><a href="#c1485">「GameMaster のゲームモードがサバイ」</a></li><li><a href="#c1482">tp</a></li><li><a href="#c1499">tp</a></li><li><a href="#c1484">tp</a></li><li><a href="#c1477">tp</a></li><li><a href="#c1486">setblock</a></li><li><a href="#c1487">setblock</a></li><li><a href="#c1476">「GameMaster:さぁ、ダンスパーティー」</a></li><li><a href="#c1491">「GameMaster のゲームモードがスペク」</a></li><li><a href="#c1479">execute</a></li><li><a href="#c1480">execute</a></li><li><a href="#c1495">「GameMaster:フフフ、残像だよ。」</a></li><li><a href="#c1481">「GameMaster: ロストエリア展開！身」</a></li><li><a href="#c1490">setblock・fill</a></li><li><a href="#c1488">tp</a></li><li><a href="#c1489">「LastGame」</a></li></ul>

<h2 id="c1498">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2065, 208, -2084)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g7.html#c1476">「GameMaster:さぁ、ダンスパーティー」</a> <small>(2065,206,-2082)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/execute @e[tag=GM] ~ ~ ~ /spreadplayers 2070 -2088 1 3 false @a[r=10]</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /execute @e[r=10] ~ ~ ~ particle enchantmenttable ~ ~ ~ 1 1 1 1 100 force</code></td></tr><tr><td>3</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /playsound minecraft:entity.endermen.teleport master @a[r=20] ~ ~ ~</code></td></tr><tr><td>4</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /effect @a[r=20] minecraft:instant_damage 4 4</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径10m以内）をばらまく</li><li>エンティティ（タグGM）の位置で：エンティティ（半径10m以内）の位置で：粒子 enchantmenttable</li><li>エンティティ（タグGM）の位置で：音 minecraft:entity.endermen.teleport を鳴らす</li><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径20m以内）にinstant_damage（4秒・強さ5）</li></ol>

<h2 id="c1478">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2065, 205, -2093)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @e[tag=DTC5] ~ ~5 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグDTC5）を~ ~5 ~へ移動</li></ol>

<h2 id="c1492">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2067, 205, -2092)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~1 ~ air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~にairを置く</li></ol>

<h2 id="c1493">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2067, 205, -2090)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~1 ~ air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~にairを置く</li></ol>

<h2 id="c1494">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2065, 205, -2083)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~1 ~ minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~にairを置く</li></ol>

<h2 id="c1496">「GameMaster: 悪夢を見てるかい？」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2064, 206, -2093)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=GM] ~ ~ ~ /summon MinecartSpawner ~ ~ ~ {    Invulnerable:true,    MinSpawnDelay:32000s,    MaxSpawnDelay:32000s,    SpawnCount:1s,    SpawnRange:0s,    RequiredPlayerRange:99s,    MaxNearbyEntities:999s,    SpawnData:{Passengers:[0:{Passengers:[0:{Particle:&quot;largesmoke&quot;,Radius:0.55f,ReapplicationDelay:10,CustomName:&quot;悪夢の粉&quot;,Duration:80,id:&quot;AreaEffectCloud&quot;,Effects:[0:{Duration:200,Id:7b,Amplifier:2b}],CustomNameVisible:0b},1:{Particle:&quot;take&quot;,Radius:1.7f,ReapplicationDelay:0,CustomName:&quot;ナイトメアオーラ&quot;,RadiusOnUse:0.0f,Duration:80,id:&quot;AreaEffectCloud&quot;,Effects:[0:{Duration:300,Id:17b,Amplifier:5b},1:{Duration:500,Id:2b,Amplifier:2b},2:{Duration:500,Id:4b,Amplifier:2b},3:{Duration:500,Id:18b,Amplifier:2b},4:{Duration:500,Id:19b,Amplifier:2b},5:{Duration:180,Id:9b,Amplifier:0b},6:{Duration:120,Id:15b,Amplifier:0b},7:{Duration:6,Id:12b,Amplifier:127b},8:{Duration:6,Id:16b,Amplifier:127b},9:{Duration:6,Id:10b,Amplifier:2b},10:{Duration:120,Id:8b,Amplifier:-20b},11:{Duration:100,Id:21b,Amplifier:0b}]},2:{Particle:&quot;reddust&quot;,Radius:0.05f,ReapplicationDelay:0,CustomName:&quot;ナイトメアオーラ&quot;,Color:0,RadiusOnUse:0.0f,Duration:80,id:&quot;AreaEffectCloud&quot;,Effects:[]},3:{ArmorDropChances:[0:0.0f,1:0.0f,2:0.0f,3:0.0f],CustomName:&quot;Grumm&quot;,Health:720.0f,ArmorItems:[0:{},1:{},2:{},3:{ench:[0:{lvl:3b,id:7b}],id:&quot;minecraft:skull&quot;,Count:0b,tag:{SkullOwner:{Id:&quot;40786ce9-b230-4d71-be12-24bac7f8ad68&quot;,Properties:{textures:[0:{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NjUzODQ3MDM2OTksInByb2ZpbGVJZCI6IjRiMjJmMDliNTM4ZjQ3ZDdiN2VhYzc5YWIyMjI3NmZkIiwicHJvZmlsZU5hbWUiOiJhbm1pbm1ha3VyYSIsInRleHR1cmVzIjp7IlNLSU4iOnsidXJsIjoiaHR0cDovL3RleHR1cmVzLm1pbmVjcmFmdC5uZXQvdGV4dHVyZS83MmNiZWE5YWE1OWRmZTdhODQ2N2VjMTUxNmUwNTFlZmRlZGNkYTMxMzg0NmM1ODExY2Q0OGU1MDYzYzJkMyJ9fX0=&quot;}]},Name:&quot;anminmakura&quot;}},Damage:3s}],Attributes:[0:{Base:720.0d,Name:&quot;generic.maxHealth&quot;},1:{Base:0.25d,Name:&quot;generic.movementSpeed&quot;},2:{Base:9.0d,Name:&quot;generic.attackDamage&quot;},3:{Base:0.7d,Name:&quot;generic.knockbackResistance&quot;},4:{Base:80.0d,Name:&quot;generic.followRange&quot;}],Silent:1b,id:&quot;PigZombie&quot;,ActiveEffects:[0:{ShowParticles:0b,Duration:2147483647,Id:14b,Amplifier:127b},1:{ShowParticles:0b,Duration:2147483647,Id:12b,Amplifier:127b}]}],CustomName:&quot;ナイトメアアイ&quot;,Health:700.0f,ArmorItems:[0:{},1:{},2:{id:&quot;minecraft:iron_chestplate&quot;,Count:0b,tag:{ench:[0:{lvl:5s,id:7s}]},Damage:0s},3:{}],Attributes:[0:{Base:700.0d,Name:&quot;generic.maxHealth&quot;},1:{Base:80.0d,Name:&quot;generic.followRange&quot;},2:{Base:0.3d,Name:&quot;generic.knockbackResistance&quot;},3:{Base:0.32d,Name:&quot;generic.movementSpeed&quot;},4:{Base:7.0d,Name:&quot;generic.attackDamage&quot;}],Silent:1b,DeathLootTable:&quot;empty&quot;,id:&quot;Bat&quot;,ActiveEffects:[0:{ShowParticles:0b,Duration:2147483647,Id:10b,Amplifier:5b},1:{ShowParticles:0b,Duration:2147483647,Id:14b,Amplifier:127b},2:{ShowParticles:0b,Duration:2147483647,Id:25b,Amplifier:-1b},3:{ShowParticles:0b,Duration:2147483647,Id:12b,Amplifier:-1b}],Tags:[0:&quot;SkillMob&quot;,1:&quot;WarpOnly&quot;]}],Health:0.0f,DeathTime:19s,id:&quot;Villager&quot;,ActiveEffects:[0:{ShowParticles:0b,Duration:20,Id:14b,Amplifier:0b}],Age:-32768s}        ,    Tags:[        CooldownRequired,        TypeChecked    ],    PortalCooldown:4,    Delay:3s}</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=30] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;:&quot;,&quot;bold&quot;:true},{&quot;text&quot;:&quot; \u60aa\u5922\u3092\u898b\u3066\u308b\u304b\u3044\uff1f&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：MinecartSpawnerを~ ~ ~に出す（名前「悪夢の粉」）</li><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径30m以内）に「GameMaster: 悪夢を見てるかい？」と表示<div class="mcpv"><span class="mc-dark_red mc-bold">GameMaster</span><span class="mc-bold">:</span><span class="mc-red mc-bold"> 悪夢を見てるかい？</span></div></li></ol>

<h2 id="c1483">「GameMasterのゲームモードがクリエイ」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2068, 206, -2092)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=30] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true},{&quot;text&quot;:&quot;のゲームモードがクリエイティブに変更されました&quot;,&quot;italic&quot;:true,&quot;color&quot;:&quot;gray&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/entitydata @e[tag=GM] {CustomName:&quot;§4§lGameMaster&quot;,CustomNameVisible:1b,Tags:[0:&quot;SkillMob&quot;,1:&quot;WarpOnly&quot;,2:&quot;PaleRider&quot;,3:&quot;GM&quot;],NoGravity:1b,AbsorptionAmount:100.0f,ArmorItems:[{id:&quot;minecraft:iron_sword&quot;,Count:1b,tag:{ench:[0:{lvl:666s,id:16s}],Unbreakable:1b,symphony7:1b,display:{Lore:[0:&quot;§7魔剣の吸命 enchantlevel.ment.666&quot;,1:&quot;§7魂の誘惑 enchantment.level.666&quot;,2:&quot;§1§l黒猫§7の皮を被った§4§l悪魔§7が宿っていると言われている§5§l魔剣&quot;,3:&quot;§7持つものに§4§l悪魔の生命力§7を与える。&quot;,4:&quot;§7代償として§4§l持ち主の寿命§7を頂く。&quot;,5:&quot;§4§l悪魔§7はいつも§c§l憎悪の激怒§7を起こしており、&quot;,6:&quot;§7その怒りの炎は§4§l永遠に相手を焼き尽くす&quot;,7:&quot;§5§l「§e§l僕を使うんだって？§5§l」&quot;,8:&quot;§5§l「§e§lしょうがないなぁー、&quot;,9:&quot;§4そんじゃ、君の寿命を頂くよ。§5§l」&quot;],Name:&quot;§4§l✡§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},AttributeModifiers:[0:{UUIDMost:716177,UUIDLeast:263777,Amount:-0.8d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;generic.maxHealth&quot;},1:{UUIDMost:198977,UUIDLeast:297267,Amount:-3.5d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;generic.attackSpeed&quot;},2:{UUIDMost:937794,UUIDLeast:120873,Amount:-666.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.luck&quot;,Operation:0,Name:&quot;generic.luck&quot;}],symp:1b}},{id:leather_leggings,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:leather_chestplate,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:skull,Damage:3,Count:1b,tag:{SkullOwner:Cat_Blacky_710}}],ArmorDropChances:[1.0F,0.0F,0.0F,0.0F],HandItems:[{id:bow,Count:0b,tag:{ench:[{id:48,lvl:100},{id:49,lvl:100}]}},{id:tipped_arrow,Count:0b,tag:{CustomPotionEffects:[{Id:7,Amplifier:3,Duration:200,ShowParticles:0b}],Potion:&quot;minecraft:water&quot;}}],PersistenceRequired:1b,Silent:1b,Glowing:1b,Team:&quot;boss&quot;,ActiveEffects:[{Id:11,Amplifier:3,Duration:200000,ShowParticles:0b}]}</code></td></tr><tr><td>3</td><td></td><td><code>/effect @e[tag=GM] clear</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players tag @e[tag=GM] remove SPEC</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径30m以内）に「GameMasterのゲームモードがクリエイティブに変更されました」と表示<div class="mcpv"><span class="mc-dark_red mc-bold mc-italic">GameMaster</span><span class="mc-gray mc-italic">のゲームモードがクリエイティブに変更されました</span></div></li><li>エンティティ（タグGM）のデータを書き換える</li><li>エンティティ（タグGM）の効果を消す</li><li>エンティティ（タグGM）にタグ SPEC を外す</li></ol>

<h2 id="c1497">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2067, 206, -2091)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~1 ~ air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~にairを置く</li></ol>

<h2 id="c1485">「GameMaster のゲームモードがサバイ」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2068, 206, -2090)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=30] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true},{&quot;text&quot;:&quot; のゲームモードがサバイバルに変更されました&quot;,&quot;italic&quot;:true,&quot;color&quot;:&quot;gray&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/effect @e[tag=GM] clear</code></td></tr><tr><td>3</td><td></td><td><code>/entitydata @e[tag=GM] {CustomName:&quot;§4§lGameMaster&quot;,CustomNameVisible:1b,NoGravity:1b,ArmorItems:[{id:&quot;minecraft:iron_sword&quot;,Count:1b,tag:{ench:[0:{lvl:666s,id:16s}],Unbreakable:1b,symphony7:1b,display:{Lore:[0:&quot;§7魔剣の吸命 enchantlevel.ment.666&quot;,1:&quot;§7魂の誘惑 enchantment.level.666&quot;,2:&quot;§1§l黒猫§7の皮を被った§4§l悪魔§7が宿っていると言われている§5§l魔剣&quot;,3:&quot;§7持つものに§4§l悪魔の生命力§7を与える。&quot;,4:&quot;§7代償として§4§l持ち主の寿命§7を頂く。&quot;,5:&quot;§4§l悪魔§7はいつも§c§l憎悪の激怒§7を起こしており、&quot;,6:&quot;§7その怒りの炎は§4§l永遠に相手を焼き尽くす&quot;,7:&quot;§5§l「§e§l僕を使うんだって？§5§l」&quot;,8:&quot;§5§l「§e§lしょうがないなぁー、&quot;,9:&quot;§4そんじゃ、君の寿命を頂くよ。§5§l」&quot;],Name:&quot;§4§l✡§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},AttributeModifiers:[0:{UUIDMost:716177,UUIDLeast:263777,Amount:-0.8d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;generic.maxHealth&quot;},1:{UUIDMost:198977,UUIDLeast:297267,Amount:-3.5d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;generic.attackSpeed&quot;},2:{UUIDMost:937794,UUIDLeast:120873,Amount:-666.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.luck&quot;,Operation:0,Name:&quot;generic.luck&quot;}],symp:1b}},{id:leather_leggings,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:leather_chestplate,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:skull,Damage:3,Count:1b,tag:{SkullOwner:Cat_Blacky_710}}],ArmorDropChances:[1.0F,0.0F,0.0F,0.0F],HandItems:[{id:iron_sword,Count:1b,tag:{display:{Name:&quot;§4§l✡§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},ench:[{id:16s,lvl:666s}]}},{id:ender_pearl,Count:1b,tag:{AttributeModifiers:[{AttributeName:&quot;generic.knockbackResistance&quot;,Name:&quot;generic.knockbackResistance&quot;,Amount:1,Operation:0,UUIDLeast:683875,UUIDMost:213911,Slot:&quot;offhand&quot;}],display:{Name:&quot;god&quot;}}}],HandDropChances:[0.0F,0.0F],PersistenceRequired:1b,Silent:1b,Glowing:1b,Team:&quot;boss&quot;,ActiveEffects:[{Id:11,Amplifier:3,Duration:200000,ShowParticles:0b}]}</code></td></tr><tr><td>4</td><td></td><td><code>/entitydata @e[tag=GM] {CustomName:&quot;§4§lGameMaster&quot;,CustomNameVisible:1b,Tags:[0:&quot;SkillMob&quot;,1:&quot;WarpOnly&quot;,2:&quot;PaleRider&quot;,3:&quot;GM&quot;],NoGravity:1b,ArmorItems:[{id:&quot;minecraft:iron_sword&quot;,Count:1b,tag:{ench:[0:{lvl:666s,id:16s}],Unbreakable:1b,symphony7:1b,display:{Lore:[0:&quot;§7魔剣の吸命 enchantlevel.ment.666&quot;,1:&quot;§7魂の誘惑 enchantment.level.666&quot;,2:&quot;§1§l黒猫§7の皮を被った§4§l悪魔§7が宿っていると言われている§5§l魔剣&quot;,3:&quot;§7持つものに§4§l悪魔の生命力§7を与える。&quot;,4:&quot;§7代償として§4§l持ち主の寿命§7を頂く。&quot;,5:&quot;§4§l悪魔§7はいつも§c§l憎悪の激怒§7を起こしており、&quot;,6:&quot;§7その怒りの炎は§4§l永遠に相手を焼き尽くす&quot;,7:&quot;§5§l「§e§l僕を使うんだって？§5§l」&quot;,8:&quot;§5§l「§e§lしょうがないなぁー、&quot;,9:&quot;§4そんじゃ、君の寿命を頂くよ。§5§l」&quot;],Name:&quot;§4§l✞§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},AttributeModifiers:[0:{UUIDMost:716177,UUIDLeast:263777,Amount:-0.8d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;generic.maxHealth&quot;},1:{UUIDMost:198977,UUIDLeast:297267,Amount:-3.5d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;generic.attackSpeed&quot;},2:{UUIDMost:937794,UUIDLeast:120873,Amount:-666.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.luck&quot;,Operation:0,Name:&quot;generic.luck&quot;}],symp:1b}},{id:leather_leggings,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:leather_chestplate,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:skull,Damage:3,Count:1b,tag:{SkullOwner:Cat_Blacky_710}}],ArmorDropChances:[1.0F,0.0F,0.0F,0.0F],HandItems:[{id:iron_sword,Count:1b,tag:{display:{Name:&quot;§4§l✡§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},ench:[{id:16s,lvl:666s}]}},{id:ender_pearl,Count:1b,tag:{display:{Name:&quot;god&quot;}}}],HandDropChances:[0.0F,0.0F],PersistenceRequired:1b,Silent:1b,Glowing:1b,Team:&quot;boss&quot;,ActiveEffects:[{Id:11,Amplifier:3,Duration:200000,ShowParticles:0b}]}</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players tag @e[tag=GM] remove SPEC</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径30m以内）に「GameMaster のゲームモードがサバイバルに変更されました」と表示<div class="mcpv"><span class="mc-dark_red mc-bold mc-italic">GameMaster</span><span class="mc-gray mc-italic"> のゲームモードがサバイバルに変更されました</span></div></li><li>エンティティ（タグGM）の効果を消す</li><li>エンティティ（タグGM）のデータを書き換える</li><li>エンティティ（タグGM）のデータを書き換える</li><li>エンティティ（タグGM）にタグ SPEC を外す</li></ol>

<h2 id="c1482">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2065, 206, -2088)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g7.html#c1484">tp</a> <small>(2065,206,-2086)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @e[tag=DTC4] ~ ~1.2 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグDTC4）を~ ~1.2 ~へ移動</li></ol>

<h2 id="c1499">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2068, 206, -2087)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @e[tag=DTC2] ~ ~1.2 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグDTC2）を~ ~1.2 ~へ移動</li></ol>

<h2 id="c1484">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2065, 206, -2086)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g7.html#c1482">tp</a> <small>(2065,206,-2088)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @e[tag=DTC1] ~ ~2 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグDTC1）を~ ~2 ~へ移動</li></ol>

<h2 id="c1477">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2068, 206, -2086)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @e[tag=DTC3] ~ ~0.37 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグDTC3）を~ ~0.37 ~へ移動</li></ol>

<h2 id="c1486">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2074, 206, -2085)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~1 ~ minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~にairを置く</li></ol>

<h2 id="c1487">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2075, 206, -2083)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 2065 208 -2083 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>2065 208 -2083にairを置く</li></ol>

<h2 id="c1476">「GameMaster:さぁ、ダンスパーティー」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2065, 206, -2082)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g7.html#c1498">execute</a> <small>(2065,208,-2084)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock 2065 208 -2083 minecraft:redstone_block</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=40] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;:\u3055\u3041\u3001\u30c0\u30f3\u30b9\u30d1\u30fc\u30c6\u30a3\u30fc\u3060\uff01&quot;,&quot;bold&quot;:true}]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>2065 208 -2083にredstone_blockを置く</li><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径40m以内）に「GameMaster:さぁ、ダンスパーティーだ！」と表示<div class="mcpv"><span class="mc-dark_red">GameMaster</span><span class="mc-bold">:さぁ、ダンスパーティーだ！</span></div></li></ol>

<h2 id="c1491">「GameMaster のゲームモードがスペク」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2068, 207, -2091)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=30] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true},{&quot;text&quot;:&quot; のゲームモードがスペクテーターに変更されました&quot;,&quot;italic&quot;:true,&quot;color&quot;:&quot;gray&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/entitydata @e[tag=GM] {ArmorItems:[{id:&quot;minecraft:iron_sword&quot;,Count:1b,tag:{ench:[0:{lvl:666s,id:16s}],Unbreakable:1b,symphony7:1b,display:{Lore:[0:&quot;§7魔剣の吸命 enchantlevel.ment.666&quot;,1:&quot;§7魂の誘惑 enchantment.level.666&quot;,2:&quot;§1§l黒猫§7の皮を被った§4§l悪魔§7が宿っていると言われている§5§l魔剣&quot;,3:&quot;§7持つものに§4§l悪魔の生命力§7を与える。&quot;,4:&quot;§7代償として§4§l持ち主の寿命§7を頂く。&quot;,5:&quot;§4§l悪魔§7はいつも§c§l憎悪の激怒§7を起こしており、&quot;,6:&quot;§7その怒りの炎は§4§l永遠に相手を焼き尽くす&quot;,7:&quot;§5§l「§e§l僕を使うんだって？§5§l」&quot;,8:&quot;§5§l「§e§lしょうがないなぁー、&quot;,9:&quot;§4そんじゃ、君の寿命を頂くよ。§5§l」&quot;],Name:&quot;§4§l✡§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},AttributeModifiers:[0:{UUIDMost:716177,UUIDLeast:263777,Amount:-0.8d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;generic.maxHealth&quot;},1:{UUIDMost:198977,UUIDLeast:297267,Amount:-3.5d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;generic.attackSpeed&quot;},2:{UUIDMost:937794,UUIDLeast:120873,Amount:-666.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.luck&quot;,Operation:0,Name:&quot;generic.luck&quot;}],symp:1b}},{},{},{}],ArmorDropChances:[1.0F,0.0F,0.0F,0.0F],HandItems:[{},{}],HandDropChances:[0.0F,0.0F],Silent:1b,Glowing:0b}</code></td></tr><tr><td>3</td><td></td><td><code>/effect @e[tag=GM] minecraft:resistance 60 4 false</code></td></tr><tr><td>4</td><td></td><td><code>/effect @e[tag=GM] minecraft:invisibility 110 110 false</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players tag @e[tag=GM] add SPEC</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard teams leave @e[tag=GM] boss </code></td></tr><tr><td>7</td><td></td><td><code>/effect @e[tag=GM] minecraft:regeneration 10 4</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径30m以内）に「GameMaster のゲームモードがスペクテーターに変更されました」と表示<div class="mcpv"><span class="mc-dark_red mc-bold mc-italic">GameMaster</span><span class="mc-gray mc-italic"> のゲームモードがスペクテーターに変更されました</span></div></li><li>エンティティ（タグGM）のデータを書き換える</li><li>エンティティ（タグGM）にresistance（60秒・強さ5）</li><li>エンティティ（タグGM）にinvisibility（110秒・強さ111）</li><li>エンティティ（タグGM）にタグ SPEC を付ける</li><li>チーム操作：leave @e[tag=GM] boss</li><li>エンティティ（タグGM）にregeneration（10秒・強さ5）</li></ol>

<h2 id="c1479">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2066, 207, -2088)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=GM] ~ ~ ~ /title @a[r=20] title {&quot;text&quot;:&quot;ModeChange&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;yellow&quot;}</code></td></tr><tr><td>2</td><td></td><td><code>/execute @r[type=ArmorStand,tag=GMR1] ~ ~ ~ setblock ~ ~ ~ redstone_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径20m以内）に大きく「ModeChange」<div class="mcpv"><span class="mc-yellow mc-bold">ModeChange</span></div></li><li>ランダムなプレイヤー（ArmorStand、タグGMR1）の位置で：~ ~ ~にredstone_blockを置く</li></ol>

<h2 id="c1480">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2066, 207, -2086)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @r[type=ArmorStand,tag=GMR2] ~ ~ ~ setblock ~ ~ ~ redstone_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ランダムなプレイヤー（ArmorStand、タグGMR2）の位置で：~ ~ ~にredstone_blockを置く</li></ol>

<h2 id="c1495">「GameMaster:フフフ、残像だよ。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2069, 207, -2086)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/spreadplayers 2070 -2088 1 3 false @e[tag=GM]</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /playsound minecraft:entity.endermen.teleport master @a[r=20] ~ ~ ~</code></td></tr><tr><td>3</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ particle enchantmenttable ~ ~ ~ 1 1 1 1 100 force</code></td></tr><tr><td>4</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ particle portal ~ ~ ~ 1 1 1 1 100 force</code></td></tr><tr><td>5</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=40] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;white&quot;},{&quot;text&quot;:&quot;:\u30d5\u30d5\u30d5\u3001\u6b8b\u50cf\u3060\u3088\u3002&quot;}]</code></td></tr><tr><td>6</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ particle sweepAttack ~ ~ ~ 1 1 1 1 100 force</code></td></tr><tr><td>7</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ effect @a[r=3] minecraft:instant_damage 4 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）をばらまく</li><li>エンティティ（タグGM）の位置で：音 minecraft:entity.endermen.teleport を鳴らす</li><li>エンティティ（タグGM）の位置で：粒子 enchantmenttable</li><li>エンティティ（タグGM）の位置で：粒子 portal</li><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径40m以内）に「GameMaster:フフフ、残像だよ。」と表示<div class="mcpv"><span class="mc-dark_red mc-bold">GameMaster</span>:フフフ、残像だよ。</div></li><li>エンティティ（タグGM）の位置で：粒子 sweepAttack</li><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径3m以内）にinstant_damage（4秒・強さ2）</li></ol>

<h2 id="c1481">「GameMaster: ロストエリア展開！身」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2075, 207, -2085)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=GM] ~ ~ ~ /tellraw @a[r=30] [&quot;&quot;,{&quot;text&quot;:&quot;GameMaster&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;: &quot;},{&quot;text&quot;:&quot;\u30ed\u30b9\u30c8\u30a8\u30ea\u30a2\u5c55\u958b\uff01\u8eab\u3082\u5fc3\u3082\u6d88\u3048\u53bb\u308c\uff01&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot;\n &quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/execute @e[tag=GM] ~ ~ ~ /execute @a[r=20] ~2 ~ ~ /summon AreaEffectCloud ~ ~1 ~ {CustomName:&quot;ロストエリア&quot;,CustomNameVisible:1,Tags:[&quot;LOST&quot;],Particle:magicCrit,Radius:0.5f,RadiusPerTick:0.01f,Duration:300,Color:16711680,Effects:[{Id:7,Amplifier:5,Duration:40}],Potion:&quot;minecraft:water&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/execute @e[tag=DM] ~ ~ ~ /execute @a[r=20] ~-2 ~ ~ /summon AreaEffectCloud ~ ~1 ~ {CustomName:&quot;ロストエリア&quot;,CustomNameVisible:1,Tags:[&quot;LOST&quot;],Particle:magicCrit,Radius:0.5f,RadiusPerTick:0.01f,Duration:300,Color:16711680,Effects:[{Id:7,Amplifier:5,Duration:40}],Potion:&quot;minecraft:water&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径30m以内）に「GameMaster: ロストエリア展開！身も心も消え去れ！
 」と表示<div class="mcpv"><span class="mc-dark_red mc-bold">GameMaster</span>: <span class="mc-red mc-bold">ロストエリア展開！身も心も消え去れ！</span><br> </div></li><li>エンティティ（タグGM）の位置で：プレイヤー全員（半径20m以内）の位置（~2 ~ ~）で：AreaEffectCloudを~ ~1 ~に出す（名前「ロストエリア」）</li><li>エンティティ（タグDM）の位置で：プレイヤー全員（半径20m以内）の位置（~-2 ~ ~）で：AreaEffectCloudを~ ~1 ~に出す（名前「ロストエリア」）</li></ol>

<h2 id="c1490">setblock・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2068, 215, -2087)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/setblock 2074 223 -2088 minecraft:end_portal_frame 0</code></td></tr><tr><td>2</td><td></td><td><code>/fill ~ ~ ~ ~ ~1 ~ minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>2074 223 -2088にend_portal_frameを置く</li><li>~ ~ ~〜~ ~1 ~をairで埋める</li></ol>

<h2 id="c1488">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2066, 221, -2088)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @p -3337 51 -2012 -90 80</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーを-3337 51 -2012へ移動</li></ol>

<h2 id="c1489">「LastGame」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2070, 221, -2088)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon Skeleton ~ ~1 ~ {CustomName:&quot;§4§lGameMaster&quot;,CustomNameVisible:1b,Tags:[0:&quot;SkillMob&quot;,1:&quot;WarpOnly&quot;,2:&quot;PaleRider&quot;,3:&quot;GM&quot;,4:&quot;TypeChecked&quot;],NoGravity:1b,AbsorptionAmount:500.0f,ArmorItems:[{id:&quot;minecraft:iron_sword&quot;,Count:1b,tag:{ench:[0:{lvl:333s,id:16s}],Unbreakable:1b,symphony7:1b,display:{Lore:[0:&quot;§7魔剣の吸命 enchantlevel.ment.666&quot;,1:&quot;§7魂の誘惑 enchantment.level.666&quot;,2:&quot;§1§l黒猫§7の皮を被った§4§l悪魔§7が宿っていると言われている§5§l魔剣&quot;,3:&quot;§7持つものに§4§l悪魔の生命力§7を与える。&quot;,4:&quot;§7代償として§4§l持ち主の寿命§7を頂く。&quot;,5:&quot;§4§l悪魔§7はいつも§c§l憎悪の激怒§7を起こしており、&quot;,6:&quot;§7その怒りの炎は§4§l永遠に相手を焼き尽くす&quot;,7:&quot;§5§l「§e§l僕を使うんだって？§5§l」&quot;,8:&quot;§5§l「§e§lしょうがないなぁー、&quot;,9:&quot;§4そんじゃ、君の寿命を頂くよ。§5§l」&quot;],Name:&quot;§4§l✡§5§l魔剣§4§l✞§5§l§kYORUNEKO§r&quot;},AttributeModifiers:[0:{UUIDMost:716177,UUIDLeast:263777,Amount:-0.8d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;generic.maxHealth&quot;},1:{UUIDMost:198977,UUIDLeast:297267,Amount:-3.5d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;generic.attackSpeed&quot;},2:{UUIDMost:937794,UUIDLeast:120873,Amount:-666.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.luck&quot;,Operation:0,Name:&quot;generic.luck&quot;}],symp:1b}},{id:leather_leggings,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:leather_chestplate,Count:0b,tag:{ench:[{id:0,lvl:100}],display:{color:0}}},{id:skull,Damage:3,Count:1b,tag:{SkullOwner:Cat_Blacky_710}}],ArmorDropChances:[1.0F,0.0F,0.0F,0.0F],HandItems:[{id:bow,Count:0b,tag:{ench:[{id:48,lvl:100},{id:49,lvl:100}]}},{id:tipped_arrow,Count:0b,tag:{CustomPotionEffects:[{Id:7,Amplifier:3,Duration:200,ShowParticles:0b}],Potion:&quot;minecraft:water&quot;}}],Attributes:[{Name:generic.maxHealth,Base:1000}],Health:1000.0f,PersistenceRequired:1b,Silent:1b,Glowing:1b,Team:&quot;boss&quot;,ActiveEffects:[{Id:11,Amplifier:3,Duration:200000,ShowParticles:0b}]}</code></td></tr><tr><td>2</td><td></td><td><code>/title @a subtitle {&quot;text&quot;:&quot;LastGame&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/title @a title [&quot;&quot;,{&quot;text&quot;:&quot;0&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;black&quot;},{&quot;text&quot;:&quot;VS&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;gold&quot;},{&quot;text&quot;:&quot; Game&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot;Master&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_purple&quot;},{&quot;text&quot;:&quot;0&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;black&quot;}]</code></td></tr><tr><td>4</td><td></td><td><code>/playsound minecraft:entity.wither.spawn voice @a[r=30] 2070 220 -2088 2 2</code></td></tr><tr><td>5</td><td></td><td><code>/playsound flamewall record @a[r=30] 2070 221 -2088 2 1</code></td></tr><tr><td>6</td><td></td><td><code>/setblock 2074 223 -2088 minecraft:end_portal_frame 0</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/fill ~ ~ ~ ~ ~1 ~ minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>Skeletonを~ ~1 ~に出す（名前「§4§lGameMaster」）</li><li>プレイヤー全員に副題で「LastGame」<div class="mcpv"><span class="mc-dark_red mc-bold">LastGame</span></div></li><li>プレイヤー全員に大きく「0VS GameMaster0」<div class="mcpv"><span class="mc-black mc-bold mc-obfuscated">0</span><span class="mc-gold mc-bold">VS</span><span class="mc-red mc-bold"> Game</span><span class="mc-dark_purple mc-bold">Master</span><span class="mc-black mc-bold mc-obfuscated">0</span></div></li><li>音 minecraft:entity.wither.spawn を鳴らす</li><li>音 flamewall を鳴らす</li><li>2074 223 -2088にend_portal_frameを置く</li><li><b>（前が成功した時だけ）</b>~ ~ ~〜~ ~1 ~をairで埋める</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
