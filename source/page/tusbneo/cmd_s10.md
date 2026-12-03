---
layout: tusbneo
title: "大図書館 (Library)：小さな仕掛け"
description: "大図書館 (Library)：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 大図書館 (Library)：小さな仕掛け</div>

# 大図書館 (Library)：小さな仕掛け

チェーン 36 本・コマンド 99 個。

<ul class="toc"><li><a href="#c1088">「= FROZEN LIBRARY =」</a></li><li><a href="#c1089">blockdata</a></li><li><a href="#c1076">blockdata</a></li><li><a href="#c1096">空</a></li><li><a href="#c1098">「エンダーチェスト内を含む、アイテム持ち込み禁」</a></li><li><a href="#c1092">blockdata</a></li><li><a href="#c1093">blockdata</a></li><li><a href="#c1097">setblock・blockdata</a></li><li><a href="#c1078">「|||| 魂喰らいし外道ﾉ蟲 ||||」</a></li><li><a href="#c1100">setblock</a></li><li><a href="#c1087">「*閉ざされた最深部から助けを乞う悲鳴が響いた」</a></li><li><a href="#c1099">「|||| 魂喰らいし外道ﾉ蟲 ||||」</a></li><li><a href="#c1106">tp</a></li><li><a href="#c1103">「賢者の持つ「天文台の鍵」が必要です！」</a></li><li><a href="#c1105">「大図書館の奥底に眠る「禁書庫の鍵」が必要です」</a></li><li><a href="#c1104">「エンダーチェスト内を含む、アイテム持ち込み禁」</a></li><li><a href="#c1102">tp</a></li><li><a href="#c1101">「エンダーチェスト内を含む、アイテム持ち込み禁」</a></li><li><a href="#c1094">fill</a></li><li><a href="#c1090">fill・playsound</a></li><li><a href="#c1091">fill・playsound</a></li><li><a href="#c1095">fill・playsound</a></li><li><a href="#c1081">宵闇</a></li><li><a href="#c1084">setblock</a></li><li><a href="#c1074">fill</a></li><li><a href="#c1085">summon・say</a></li><li><a href="#c1086">scoreboard・say</a></li><li><a href="#c1072">entitydata・particle</a></li><li><a href="#c1071">entitydata</a></li><li><a href="#c1082">「ワープクリスタル【大図書館 初期地点】が開通」</a></li><li><a href="#c1080">tp</a></li><li><a href="#c1073">fill</a></li><li><a href="#c1083">fill</a></li><li><a href="#c1079">「* 大図書館天文台 座標 の解読に成功しまし」</a></li><li><a href="#c1077">entitydata・particle</a></li><li><a href="#c1075">entitydata</a></li></ul>

<h2 id="c1088">「= FROZEN LIBRARY =」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2893, 7, -2512)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/title @a[r=10] subtitle [&quot;&quot;,{&quot;text&quot;:&quot;= &quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot;FROZEN&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;aqua&quot;},{&quot;text&quot;:&quot; LIBRARY&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot; =&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;aqua&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/title @a[r=10] title [&quot;&quot;,{&quot;text&quot;:&quot;||&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot; \u51cd\u7d50\u3057\u305f&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;aqua&quot;},{&quot;text&quot;:&quot;\u7981\u66f8\u5eab &quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot;||&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;aqua&quot;}]</code></td></tr><tr><td>3</td><td></td><td><code>/playsound minecraft:entity.guardian.death master @a[r=5]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径10m以内）に副題で「= FROZEN LIBRARY =」<div class="mcpv"><span class="mc-red mc-bold">= </span><span class="mc-aqua mc-bold">FROZEN</span><span class="mc-red mc-bold"> LIBRARY</span><span class="mc-aqua mc-bold"> =</span></div></li><li>プレイヤー全員（半径10m以内）に大きく「|| 凍結した禁書庫 ||」<div class="mcpv"><span class="mc-red mc-bold mc-obfuscated">||</span><span class="mc-aqua mc-bold"> 凍結した</span><span class="mc-red mc-bold">禁書庫 </span><span class="mc-aqua mc-bold mc-obfuscated">||</span></div></li><li>音 minecraft:entity.guardian.death を鳴らす</li></ol>

<h2 id="c1089">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2883, 7, -2510)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~3 ~ {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:1s,id:51s}],RepairCost:1000000000,HideFlags:3,display:{Lore:[0:&quot;§9§l古の杖§6の真の姿。&quot;,1:&quot;§9古代の魔導士達§6の知識を結集して作られた&quot;,2:&quot;§d§l左手用§6の杖。&quot;],Name:&quot;§e§ka§6§l賢者の杖§e§ka&quot;},AttributeModifiers:[0:{UUIDMost:2L,UUIDLeast:1L,Amount:-0.9d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;HaruEditor&quot;},1:{UUIDMost:2L,UUIDLeast:2L,Amount:10.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HaruEditor&quot;},2:{UUIDMost:2L,UUIDLeast:3L,Amount:15.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;HaruEditor&quot;},3:{UUIDMost:2L,UUIDLeast:4L,Amount:0.1d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;HaruEditor&quot;}]},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~3 ~のブロックのデータを {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:carrot_o にする</li></ol>

<h2 id="c1076">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2891, 8, -2519)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata -2891 10 -2519 {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:iron_chestplate&quot;,Count:0b,tag:{ench:[0:{lvl:15s,id:0s},1:{lvl:15s,id:1s},2:{lvl:15s,id:2s},3:{lvl:15s,id:4s},4:{lvl:2s,id:5s},5:{lvl:15s,id:6s},6:{lvl:15s,id:7s},7:{lvl:15s,id:8s},8:{lvl:15s,id:3s}],RepairCost:1000000000,Unbreakable:1b,symphony4:1b,display:{Lore:[0:&quot;§7魂の共鳴 enchantlevel.ment.15&quot;],color:&quot;1.6777215E7f&quot;,Name:&quot;§5§km§9§ky§b§kt§a§kh§e§ki§6§kc§c§ka§d§kl§f§l§n アウターパーフェクト §d§km§c§ky§6§kt§e§kh§a§ki§b§kc§9§ka§5§kl§r&quot;},AttributeModifiers:[0:{UUIDMost:4L,UUIDLeast:1L,Amount:0.25d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;anmin&quot;},1:{UUIDMost:4L,UUIDLeast:2L,Amount:1.0d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;anmin&quot;},2:{UUIDMost:4L,UUIDLeast:3L,Amount:0.05d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;anmin&quot;},3:{UUIDMost:4L,UUIDLeast:4L,Amount:0.35d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:2,Name:&quot;anmin&quot;},4:{UUIDMost:4L,UUIDLeast:5L,Amount:0.35d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.armor&quot;,Operation:2,Name:&quot;anmin&quot;},5:{UUIDMost:4L,UUIDLeast:6L,Amount:0.35d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.armorToughness&quot;,Operation:2,Name:&quot;anmin&quot;},6:{UUIDMost:4L,UUIDLeast:7L,Amount:0.4d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:2,Name:&quot;anmin&quot;}],symp:1b},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2891 10 -2519のブロックのデータを {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:iron_che にする</li></ol>

<h2 id="c1096">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2877, 8, -2512)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1098">「エンダーチェスト内を含む、アイテム持ち込み禁」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2877, 8, -2511)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] remove busata</code></td></tr><tr><td>2</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {Inventory:[{}]}</code></td></tr><tr><td>3</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {EnderItems:[{}]}</code></td></tr><tr><td>4</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /tellraw @a[tag=busata,r=3] {&quot;text&quot;:&quot;エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}</code></td></tr><tr><td>5</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /tp @a[tag=!busata,r=3] -2881 51 -2438 -180 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）にタグ busata を外す</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{Inventory:[{}]}に合う物）にタグ busata を付ける</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{EnderItems:[{}]}に合う物）にタグ busata を付ける</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（タグbusata、半径3m以内）に「エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！」と表示<div class="mcpv"><span class="mc-red mc-bold">エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！</span></div></li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（タグbusataなし、半径3m以内）を-2881 51 -2438へ移動</li></ol>

<h2 id="c1092">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2883, 8, -2510)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata -2883 9 -2510 {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:0b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§rマナがなければ殴ればいいじゃない&quot;,1:&quot;§rというコンセプトで作られた鈍器&quot;],Name:&quot;§r§l黒魔導士のメイス&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;AttackPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;AtkSpeedPlus&quot;}]},Damage:0s},1:{Slot:1b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r森の香りが心地よい&quot;,1:&quot;§r持つ者の生命力を増幅させる杖&quot;],Name:&quot;§r§l白魔導士のクロージャ&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:12.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HealthPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.25d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;HealthPlus&quot;}]},Damage:0s},2:{Slot:2b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r美味しそうな香りを放つ&quot;,1:&quot;§rどこまでも走れそうに思わせる杖&quot;],Name:&quot;§r§l召喚士のタクト&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:1,Name:&quot;SpeedPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.1d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;HealthPlus&quot;}]},Damage:0s},3:{Slot:3b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:7s,id:16s},1:{lvl:7s,id:17s},2:{lvl:7s,id:18s},3:{lvl:1s,id:19s},4:{lvl:7s,id:20s}],RepairCost:1000000000,display:{Name:&quot;§4§lレッドキャロット&quot;}},Damage:0s},4:{Slot:4b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[],RepairCost:1000000000,display:{Lore:[0:&quot;§4§k§oCane of ko handed down&quot;,1:&quot;§4§k§ofrom generation to generation...&quot;],Name:&quot;§9§l古の杖&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:-0.25d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;wax&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:30.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;wax&quot;},2:{UUIDMost:1L,UUIDLeast:3L,Amount:-3.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;wax&quot;}]},Damage:0s},5:{Slot:5b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:7s,id:16s},1:{lvl:7s,id:17s},2:{lvl:7s,id:18s},3:{lvl:1s,id:19s},4:{lvl:7s,id:20s}],RepairCost:1000000000,display:{Name:&quot;§4§lレッドキャロット&quot;}},Damage:0s},6:{Slot:6b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r美味しそうな香りを放つ&quot;,1:&quot;§rどこまでも走れそうに思わせる杖&quot;],Name:&quot;§r§l召喚士のタクト&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:1,Name:&quot;SpeedPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.1d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;HealthPlus&quot;}]},Damage:0s},7:{Slot:7b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r森の香りが心地よい&quot;,1:&quot;§r持つ者の生命力を増幅させる杖&quot;],Name:&quot;§r§l白魔導士のクロージャ&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:12.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HealthPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.25d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;HealthPlus&quot;}]},Damage:0s},8:{Slot:8b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§rマナがなければ殴ればいいじゃない&quot;,1:&quot;§rというコンセプトで作られた鈍器&quot;],Name:&quot;§r§l黒魔導士のメイス&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;AttackPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;AtkSpeedPlus&quot;}]},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2883 9 -2510のブロックのデータを {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:0b,id:&quot;minecraft:carrot_o にする</li></ol>

<h2 id="c1093">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2892, 8, -2501)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {CustomName:&quot;超・作業台&quot;,x:-2892,y:9,z:-2501,Items:[0:{Slot:0b,id:&quot;minecraft:iron_ingot&quot;,Count:4b,tag:{ench:[0:{lvl:0s,id:0s}],RepairCost:1000000000,HideFlags:1,display:{Name:&quot;§4§3高反発まくら&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;HaruEditor&quot;}]},Damage:0s},1:{Slot:1b,id:&quot;minecraft:lingering_potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:1b,Duration:3,Id:6b,Amplifier:10b},1:{ShowParticles:1b,Duration:3,Id:14b,Amplifier:3b},2:{ShowParticles:1b,Duration:0,Id:25b,Amplifier:-127b},3:{ShowParticles:1b,Duration:0,Id:12b,Amplifier:-55b}],HideFlags:32,display:{Lore:[0:&quot;§5神秘の液体が詰まっている。&quot;,1:&quot;§5中身に触れるとMPとHPが&quot;,2:&quot;§5異常な速度で回復する。&quot;],Name:&quot;§c§lエ§6§lク§e§lス§a§lエ§3§lリ§9§lク§d§lサ§5§lー&quot;}},Damage:0s},2:{Slot:2b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:10s,id:16s},1:{lvl:10s,id:18s},2:{lvl:10s,id:19s},3:{lvl:10s,id:20s}],RepairCost:1000000000,HideFlags:35,display:{Lore:[0:&quot;§d§l星雲の力が宿った杖。&quot;],Name:&quot;§d§kSpace§5§l-§d۞§5§l-ネビュラ・ロッド-§d۞§5§l-§d§kSpace&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;anmin&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.2d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;anmin&quot;},2:{UUIDMost:1L,UUIDLeast:3L,Amount:0.1d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:0,Name:&quot;anmin&quot;},3:{UUIDMost:1L,UUIDLeast:4L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;anmin&quot;},4:{UUIDMost:1L,UUIDLeast:5L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.armor&quot;,Operation:0,Name:&quot;anmin&quot;},5:{UUIDMost:1L,UUIDLeast:6L,Amount:2.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;anmin&quot;},6:{UUIDMost:2L,UUIDLeast:1L,Amount:0.1d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;anmin&quot;},7:{UUIDMost:2L,UUIDLeast:2L,Amount:0.2d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:2,Name:&quot;anmin&quot;},8:{UUIDMost:2L,UUIDLeast:3L,Amount:1.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;anmin&quot;},9:{UUIDMost:2L,UUIDLeast:4L,Amount:0.5d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:2,Name:&quot;anmin&quot;},10:{UUIDMost:2L,UUIDLeast:5L,Amount:0.5d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.armor&quot;,Operation:2,Name:&quot;anmin&quot;},11:{UUIDMost:2L,UUIDLeast:6L,Amount:0.5d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:2,Name:&quot;anmin&quot;}]},Damage:0s},3:{Slot:3b,id:&quot;minecraft:magma_cream&quot;,Count:3b,tag:{ench:[0:{lvl:3s,id:20s},1:{lvl:5s,id:16s},2:{lvl:3s,id:19s}],RepairCost:1000000000,HideFlags:32,display:{Name:&quot;§c§lサン&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:6.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;wax&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.03d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;wax&quot;},2:{UUIDMost:1L,UUIDLeast:3L,Amount:0.04d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:0,Name:&quot;wax&quot;},3:{UUIDMost:1L,UUIDLeast:4L,Amount:0.04d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:0,Name:&quot;wax&quot;},4:{UUIDMost:1L,UUIDLeast:5L,Amount:4.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;wax&quot;}]},Damage:0s},4:{Slot:4b,id:&quot;minecraft:end_crystal&quot;,Count:4b,tag:{HideFlags:60,display:{Name:&quot;§e§lエストレーヤ&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:2.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;wax100&quot;},1:{UUIDMost:2L,UUIDLeast:1L,Amount:2.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:0,Name:&quot;wax100&quot;}]},Damage:0s},5:{Slot:5b,id:&quot;minecraft:ender_pearl&quot;,Count:3b,tag:{ench:[0:{lvl:3s,id:18s},1:{lvl:5s,id:16s},2:{lvl:3s,id:19s}],RepairCost:1000000000,HideFlags:32,display:{Name:&quot;§3§lムーン&quot;},AttributeModifiers:[0:{UUIDMost:2L,UUIDLeast:1L,Amount:6.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;wax&quot;},1:{UUIDMost:2L,UUIDLeast:2L,Amount:0.03d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;wax&quot;},2:{UUIDMost:2L,UUIDLeast:3L,Amount:0.04d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:0,Name:&quot;wax&quot;},3:{UUIDMost:2L,UUIDLeast:4L,Amount:0.04d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:0,Name:&quot;wax&quot;},4:{UUIDMost:2L,UUIDLeast:5L,Amount:4.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.armor&quot;,Operation:0,Name:&quot;wax&quot;}]},Damage:0s},6:{Slot:6b,id:&quot;minecraft:bed&quot;,Count:1b,tag:{ench:[0:{lvl:9999s,id:19s},1:{lvl:9999s,id:32s},2:{lvl:9999s,id:20s},3:{lvl:9999s,id:17s},4:{lvl:9999s,id:18s}],RepairCost:1000000000,Legacy:1b,display:{Name:&quot;ファイナルベント&quot;}},Damage:0s},7:{Slot:7b,id:&quot;minecraft:potion&quot;,Count:1b,tag:{CustomPotionEffects:[0:{ShowParticles:1b,Duration:0,Id:23b,Amplifier:104b},1:{ShowParticles:1b,Duration:0,Id:25b,Amplifier:-128b},2:{ShowParticles:0b,Duration:200,Id:24b,Amplifier:0b},3:{ShowParticles:0b,Duration:20,Id:6b,Amplifier:10b},4:{ShowParticles:0b,Duration:20,Id:14b,Amplifier:-1b},5:{ShowParticles:0b,Duration:400,Id:3b,Amplifier:4b}],HideFlags:32,display:{Lore:[0:&quot;§a知恵の樹§3から採れた§5禁断の果実§3の酒。&quot;,1:&quot;§3飲むと§c§n数秒後に死ぬ§3事から、&quot;,2:&quot;§5飲んではいけない§3とされている。&quot;],Name:&quot;§5§l禁断の果実酒&quot;}},Damage:0s},8:{Slot:8b,id:&quot;minecraft:tipped_arrow&quot;,Count:4b,tag:{CustomPotionEffects:[0:{ShowParticles:0b,Duration:200,Id:1b,Amplifier:127b},1:{ShowParticles:0b,Duration:200,Id:14b,Amplifier:-1b},2:{ShowParticles:0b,Duration:200,Id:5b,Amplifier:5b},3:{ShowParticles:0b,Duration:200,Id:15b,Amplifier:127b},4:{ShowParticles:0b,Duration:200,Id:16b,Amplifier:127b},5:{ShowParticles:1b,Duration:200,Id:25b,Amplifier:-128b}],HideFlags:32,display:{Lore:[0:&quot;§f刺さった者は§d幸福感§fに満たされ&quot;,1:&quot;§c力§fと§eやる気§fに満ち溢れ&quot;,2:&quot;§f余りの速さに§b見えなくなる速度§fで駆け回る。&quot;],Name:&quot;§d§l幸福の矢&quot;}},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {CustomName:&quot;超・作業台&quot;,x:-2892,y:9,z:-2501,Items:[0:{Slot:0b,id にする</li></ol>

<h2 id="c1097">setblock・blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2876, 8, -2497)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock -2883 10 -2510 {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:1s,id:51s}],RepairCost:1000000000,HideFlags:3,display:{Lore:[0:&quot;§9§l古の杖§6の真の姿。&quot;,1:&quot;§9古代の魔導士達§6の知識を結集して作られた&quot;,2:&quot;§d§l左手用§6の杖。&quot;],Name:&quot;§e§ka§6§l賢者の杖§e§ka&quot;},AttributeModifiers:[0:{UUIDMost:2L,UUIDLeast:1L,Amount:-0.9d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;HaruEditor&quot;},1:{UUIDMost:2L,UUIDLeast:2L,Amount:10.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HaruEditor&quot;},2:{UUIDMost:2L,UUIDLeast:3L,Amount:15.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;HaruEditor&quot;},3:{UUIDMost:2L,UUIDLeast:4L,Amount:0.1d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;HaruEditor&quot;}]},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr><tr><td>2</td><td></td><td><code>/blockdata -2883 9 -2510 {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:0b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§rマナがなければ殴ればいいじゃない&quot;,1:&quot;§rというコンセプトで作られた鈍器&quot;],Name:&quot;§r§l黒魔導士のメイス&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;AttackPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;AtkSpeedPlus&quot;}]},Damage:0s},1:{Slot:1b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r森の香りが心地よい&quot;,1:&quot;§r持つ者の生命力を増幅させる杖&quot;],Name:&quot;§r§l白魔導士のクロージャ&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:12.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HealthPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.25d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;HealthPlus&quot;}]},Damage:0s},2:{Slot:2b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r美味しそうな香りを放つ&quot;,1:&quot;§rどこまでも走れそうに思わせる杖&quot;],Name:&quot;§r§l召喚士のタクト&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:1,Name:&quot;SpeedPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.1d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;HealthPlus&quot;}]},Damage:0s},3:{Slot:3b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:7s,id:16s},1:{lvl:7s,id:17s},2:{lvl:7s,id:18s},3:{lvl:1s,id:19s},4:{lvl:7s,id:20s}],RepairCost:1000000000,display:{Name:&quot;§4§lレッドキャロット&quot;}},Damage:0s},4:{Slot:4b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[],RepairCost:1000000000,display:{Lore:[0:&quot;§4§k§oCane of ko handed down&quot;,1:&quot;§4§k§ofrom generation to generation...&quot;],Name:&quot;§9§l古の杖&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:-0.25d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;wax&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:30.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;wax&quot;},2:{UUIDMost:1L,UUIDLeast:3L,Amount:-3.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;wax&quot;}]},Damage:0s},5:{Slot:5b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:7s,id:16s},1:{lvl:7s,id:17s},2:{lvl:7s,id:18s},3:{lvl:1s,id:19s},4:{lvl:7s,id:20s}],RepairCost:1000000000,display:{Name:&quot;§4§lレッドキャロット&quot;}},Damage:0s},6:{Slot:6b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r美味しそうな香りを放つ&quot;,1:&quot;§rどこまでも走れそうに思わせる杖&quot;],Name:&quot;§r§l召喚士のタクト&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:1,Name:&quot;SpeedPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.1d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:1,Name:&quot;HealthPlus&quot;}]},Damage:0s},7:{Slot:7b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§r森の香りが心地よい&quot;,1:&quot;§r持つ者の生命力を増幅させる杖&quot;],Name:&quot;§r§l白魔導士のクロージャ&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:12.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HealthPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:0.25d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;HealthPlus&quot;}]},Damage:0s},8:{Slot:8b,id:&quot;minecraft:carrot_on_a_stick&quot;,Count:0b,tag:{display:{Lore:[0:&quot;§rマナがなければ殴ればいいじゃない&quot;,1:&quot;§rというコンセプトで作られた鈍器&quot;],Name:&quot;§r§l黒魔導士のメイス&quot;},AttributeModifiers:[0:{UUIDMost:1L,UUIDLeast:1L,Amount:10.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;AttackPlus&quot;},1:{UUIDMost:1L,UUIDLeast:2L,Amount:-1.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;AtkSpeedPlus&quot;}]},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/blockdata -2891 10 -2519 {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:iron_chestplate&quot;,Count:0b,tag:{ench:[0:{lvl:15s,id:0s},1:{lvl:15s,id:1s},2:{lvl:15s,id:2s},3:{lvl:15s,id:4s},4:{lvl:2s,id:5s},5:{lvl:15s,id:6s},6:{lvl:15s,id:7s},7:{lvl:15s,id:8s},8:{lvl:15s,id:3s}],RepairCost:1000000000,Unbreakable:1b,symphony4:1b,display:{Lore:[0:&quot;§7魂の共鳴 enchantlevel.ment.15&quot;],color:&quot;1.6777215E7f&quot;,Name:&quot;§5§km§9§ky§b§kt§a§kh§e§ki§6§kc§c§ka§d§kl§f§l§n アウターパーフェクト §d§km§c§ky§6§kt§e§kh§a§ki§b§kc§9§ka§5§kl§r&quot;},AttributeModifiers:[0:{UUIDMost:4L,UUIDLeast:1L,Amount:0.25d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;anmin&quot;},1:{UUIDMost:4L,UUIDLeast:2L,Amount:1.0d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;anmin&quot;},2:{UUIDMost:4L,UUIDLeast:3L,Amount:0.05d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;anmin&quot;},3:{UUIDMost:4L,UUIDLeast:4L,Amount:0.35d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:2,Name:&quot;anmin&quot;},4:{UUIDMost:4L,UUIDLeast:5L,Amount:0.35d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.armor&quot;,Operation:2,Name:&quot;anmin&quot;},5:{UUIDMost:4L,UUIDLeast:6L,Amount:0.35d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.armorToughness&quot;,Operation:2,Name:&quot;anmin&quot;},6:{UUIDMost:4L,UUIDLeast:7L,Amount:0.4d,Slot:&quot;chest&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:2,Name:&quot;anmin&quot;}],symp:1b},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr><tr><td>4</td><td></td><td><code>/setblock -2892 10 -2519 {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:iron_helmet&quot;,Count:0b,tag:{ench:[0:{lvl:15s,id:0s},1:{lvl:15s,id:1s},2:{lvl:15s,id:2s},3:{lvl:15s,id:4s},4:{lvl:2s,id:5s},5:{lvl:15s,id:6s},6:{lvl:15s,id:7s},7:{lvl:15s,id:8s},8:{lvl:15s,id:3s}],RepairCost:1000000000,Unbreakable:1b,symphony3:1b,display:{Lore:[0:&quot;§7魂の共鳴 enchantlevel.ment.15&quot;],color:&quot;1.6777215E7f&quot;,Name:&quot;§5§km§9§ky§b§kt§a§kh§e§ki§6§kc§c§ka§d§kl§f§l§n アウターパーフェクト §d§km§c§ky§6§kt§e§kh§a§ki§b§kc§9§ka§5§kl§r&quot;},AttributeModifiers:[0:{UUIDMost:3L,UUIDLeast:1L,Amount:0.25d,Slot:&quot;head&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:2,Name:&quot;anmin&quot;},1:{UUIDMost:3L,UUIDLeast:2L,Amount:1.0d,Slot:&quot;head&quot;,AttributeName:&quot;generic.knockbackResistance&quot;,Operation:0,Name:&quot;anmin&quot;},2:{UUIDMost:3L,UUIDLeast:3L,Amount:0.05d,Slot:&quot;head&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;anmin&quot;},3:{UUIDMost:3L,UUIDLeast:4L,Amount:0.35d,Slot:&quot;head&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:2,Name:&quot;anmin&quot;},4:{UUIDMost:3L,UUIDLeast:5L,Amount:0.35d,Slot:&quot;head&quot;,AttributeName:&quot;generic.armor&quot;,Operation:2,Name:&quot;anmin&quot;},5:{UUIDMost:3L,UUIDLeast:6L,Amount:0.35d,Slot:&quot;head&quot;,AttributeName:&quot;generic.armorToughness&quot;,Operation:2,Name:&quot;anmin&quot;},6:{UUIDMost:3L,UUIDLeast:7L,Amount:0.4d,Slot:&quot;head&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:2,Name:&quot;anmin&quot;}],symp:1b},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2883 10 -2510に{CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;carrot_on_a_stick&quot;,Count:0b,tag:{ench:[0:{lvl:1s,id:51s}],RepairCost:1000000000,HideFlags:3,display:{Lore:[0:&quot;§9§l古の杖§6の真の姿。&quot;,1:&quot;§9古代の魔導士達§6の知識を結集して作られた&quot;,2:&quot;§d§l左手用§6の杖。&quot;],Name:&quot;§e§ka§6§l賢者の杖§e§ka&quot;},AttributeModifiers:[0:{UUIDMost:2L,UUIDLeast:1L,Amount:-0.9d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;HaruEditor&quot;},1:{UUIDMost:2L,UUIDLeast:2L,Amount:10.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;HaruEditor&quot;},2:{UUIDMost:2L,UUIDLeast:3L,Amount:15.0d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.attackDamage&quot;,Operation:0,Name:&quot;HaruEditor&quot;},3:{UUIDMost:2L,UUIDLeast:4L,Amount:0.1d,Slot:&quot;offhand&quot;,AttributeName:&quot;generic.movementSpeed&quot;,Operation:2,Name:&quot;HaruEditor&quot;}]},Damage:0s}],id:&quot;Dropper&quot;,Lock:&quot;&quot;}を置く</li><li>-2883 9 -2510のブロックのデータを {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:0b,id:&quot;minecraft:carrot_o にする</li><li>-2891 10 -2519のブロックのデータを {CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;minecraft:iron_che にする</li><li>-2892 10 -2519に{CustomName:&quot;超・作業台&quot;,Items:[0:{Slot:4b,id:&quot;iron_helmet&quot;,Count:0b,tag:{ench:[0:{lvl:15s,id:0s},1:{lvl:15s,id:1s},2:{lvl:15s,id:2s},3:{lvl:15s,id:4s},4:{lvl:2s,id:5s},5:{lvl:15s,id:6s},6:{lvl:15s,id:7s},7:{lvl:15s,id:8s},8:{lvl:15s,id:3s}],RepairCost:1000000000,Unbreakable:1b,symphony3:1b,display:{Lore:[0:&quot;§7魂の共鳴を置く</li></ol>

<h2 id="c1078">「|||| 魂喰らいし外道ﾉ蟲 ||||」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 18, -2521)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>8個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/kill @e[type=Shulker,team=boss]</code></td></tr><tr><td>2</td><td></td><td><code>/tp @a[r=100,tag=!ISFUnreached] -2882 20 -2509 0 0</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/summon CaveSpider -2881 20 -2499 {CustomName:&quot;§1§k||||§5§l魂喰らいし§2§l外道ﾉ蟲§1§k||||§r&quot;,Glowing:1b,CustomNameVisible:1b,Team:&quot;boss&quot;,Tags:[SkillMob,Shinen,WarpOnly],ArmorItems:[{},{},{id:end_crystal,Count:0b,tag:{display:{Name:&quot;深淵の魔石&quot;},ench:[{id:0s,lvl:30s},{id:1s,lvl:30s},{id:2s,lvl:30s},{id:3s,lvl:30s},{id:4s,lvl:30s},{id:5s,lvl:30s}]}},{}],HandItems:[{id:iron_ingot,Count:0b,tag:{display:{Name:&quot;炎毒の牙&quot;},ench:[{id:16s,lvl:20s},{id:20s,lvl:100s}]}},{id:iron_ingot,Count:0b,tag:{display:{Name:&quot;炎毒の牙&quot;},ench:[{id:16s,lvl:20s},{id:20s,lvl:100s}]}}],Attributes:[{Name:generic.maxHealth,Base:800d},{Name:generic.movementSpeed,Base:0.45d},{Name:generic.attackDamage,Base:60d},{Name:generic.followRange,Base:100d},{Name:generic.knockbackResistance,Base:1d},{Name:generic.armor,Base:20d}],Health:800.0f,Passengers:[0:{id:&quot;Witch&quot;,Team:&quot;boss&quot;,Glowing:1b,CustomName:&quot;&#x27;§5§k|||§9§k123§2蟲§5憑き§5傀儡の§d魔女§5§k|||§9§k123&quot;,CustomNameVisible:1b,Tags:[SkillMob,PaleRider,taraiZ],ArmorItems:[{id:string,Count:0b,tag:{display:{Name:&quot;黄泉還りの業&quot;},ench:[{id:0d,lvl:20d}]}},{id:string,Count:0b,tag:{display:{Name:&quot;黄泉還りの業&quot;},ench:[{id:0d,lvl:20d}]}},{id:string,Count:0b,tag:{display:{Name:&quot;黄泉還りの業&quot;},ench:[{id:0s,lvl:20s}]}},{id:iron_sword,Count:1b,tag:{ench:[0:{lvl:333s,id:16s}],symphony8:1b,Unbreakable:1b,display:{Lore:[0:&quot;§7魂の腐敗 enchantlevel.ment.444&quot;,1:&quot;§7妖刀の支配 enchantment.level.999&quot;,2:&quot;§6§l黄泉の国§7の力を宿す妖刀§5§l妖刀&quot;,3:&quot;§7強大な力は持ち主をも§4§l蝕む。&quot;,4:&quot;§7その罪は§f§l白い大蛇&quot;,5:&quot;§4§l--囁き------------------------&quot;,6:&quot;§7＊「私を殺したあいつは赦さない…」&quot;,7:&quot;§5§l＊「殺せ！私の糧となれ！」&quot;,8:&quot;§5§l＊「男はみんなそうだ…なんともおろかなのじゃ」&quot;,9:&quot;§4＊「面白い。私を扱うかの？」&quot;],Name:&quot;§4§l✡§5§l妖刀§4§l✞§5§l§kYOIYAMI§r&quot;},AttributeModifiers:[0:{UUIDMost:716171,UUIDLeast:263789,Amount:50.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.maxHealth&quot;,Operation:0,Name:&quot;generic.maxHealth&quot;},1:{UUIDMost:198971,UUIDLeast:297260,Amount:-3.5d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.attackSpeed&quot;,Operation:0,Name:&quot;generic.attackSpeed&quot;},2:{UUIDMost:937594,UUIDLeast:120813,Amount:-444.0d,Slot:&quot;mainhand&quot;,AttributeName:&quot;generic.luck&quot;,Operation:0,Name:&quot;generic.luck&quot;}],symp:1b}}],ArmorDropChances:[0.0F,0.0F,0.0F,1.0F],HandItems:[{id:carrot_on_a_stick,Count:0b,tag:{Unbreakable:1b,display:{Name:&quot;§c§k00不死鳥の羽杖§c§k00§r&quot;,Lore:[不死鳥の羽で作られた魔法の杖]},ench:[{id:1s,lvl:777s},{id:20s,lvl:777s},{id:51s,lvl:777s}]}},{id:iron_sword,Damage:9999,Count:0b,tag:{AttributeModifiers:[{AttributeName:&quot;generic.attackDamage&quot;,Name:&quot;generic.attackDamage&quot;,Amount:6666d,Operation:0,UUIDLeast:695011,UUIDMost:854816,Slot:&quot;mainhand&quot;}],display:{Name:&quot;不死断ちの小刀&quot;,Lore:[黄泉に還す。,魂の開放。]},ench:[{id:16s,lvl:6666s},{id:17s,lvl:6666s},{id:18s,lvl:6666s},{id:19s,lvl:6666s},{id:51s,lvl:6666s}]}}],Attributes:[{Name:generic.maxHealth,Base:1000d},{Name:generic.movementSpeed,Base:0.3d},{Name:generic.attackDamage,Base:60d},{Name:generic.followRange,Base:99d},{Name:generic.armor,Base:20d}],Health:1000.0f},1:,{id:&quot;Shulker&quot;,Team:&quot;boss&quot;,Tags:[&quot;SpawnerCore&quot;,&quot;Enemy&quot;],AttachFace:1b,CustomName:&quot;呪縛の具現化&quot;,CustomNameVisible:1b,ArmorItems:[{id:stick,Count:0b},{},{},{}],Invulnerable:1b,Silent:1b,ActiveEffects:[{Id:14b,Amplifier:127b,Duration:1200000,ShowParticles:0b}],Passengers:[{id:&quot;AreaEffectCloud&quot;,CustomName:&quot;黄泉繋ぎの魔糸&quot;,CustomNameVisible:1b,Particle:endRod,Radius:0.01f,Duration:40,Effects:[{Id:11b,Amplifier:4b,Duration:20,ShowParticles:1b}]}]}]}</code></td></tr><tr><td>4</td><td></td><td><code>/title @a[r=100,tag=!ISFUnreached] subtitle [&quot;&quot;,{&quot;text&quot;:&quot;||||&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;black&quot;},{&quot;text&quot;:&quot; \u9b42&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;\u55b0\u3089\u3044\u3057\u5916\u9053\uff89&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_gray&quot;},{&quot;text&quot;:&quot;\u87f2 &quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;||||&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;black&quot;}]</code></td></tr><tr><td>5</td><td></td><td><code>/title @a[r=100,tag=!ISFUnreached] title [&quot;&quot;,{&quot;text&quot;:&quot;VS \u0020&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_gray&quot;},{&quot;text&quot;:&quot;\u87f2&quot;,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;\u6191\u304d&quot;,&quot;color&quot;:&quot;dark_purple&quot;},{&quot;text&quot;:&quot;\u5080\u5121\u306e\u9b54\u5973&quot;,&quot;bold&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_purple&quot;}]</code></td></tr><tr><td>6</td><td></td><td><code>/execute @a[r=100,tag=ISFUnreached] ~ ~ ~ /me 「氷結世界の封印が解けない！」</code></td></tr><tr><td>7</td><td></td><td><code>/stopsound @a[r=100]</code></td></tr><tr><td>8</td><td></td><td><code>/playsound himei record @a[r=100] ~ ~ ~ 10 1 0.3</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（Shulker、チームboss）を消す</li><li>プレイヤー全員（半径100m以内、タグISFUnreachedなし）を-2882 20 -2509へ移動</li><li><b>（前が成功した時だけ）</b>CaveSpiderを-2881 20 -2499に出す（名前「§1§k||||§5§l魂喰らいし§2§l外道ﾉ蟲§1§k||||§r」）</li><li>プレイヤー全員（半径100m以内、タグISFUnreachedなし）に副題で「|||| 魂喰らいし外道ﾉ蟲 ||||」<div class="mcpv"><span class="mc-black mc-bold mc-obfuscated">||||</span><span class="mc-dark_red mc-bold"> 魂</span><span class="mc-dark_gray mc-bold">喰らいし外道ﾉ</span><span class="mc-dark_green mc-bold">蟲 </span><span class="mc-black mc-bold mc-obfuscated">||||</span></div></li><li>プレイヤー全員（半径100m以内、タグISFUnreachedなし）に大きく「VS  蟲憑き傀儡の魔女」<div class="mcpv"><span class="mc-dark_gray mc-bold mc-italic mc-underlined">VS  </span><span class="mc-dark_green">蟲</span><span class="mc-dark_purple">憑き</span><span class="mc-dark_purple mc-bold mc-underlined">傀儡の魔女</span></div></li><li>プレイヤー全員（半径100m以内、タグISFUnreached）の位置で：me 「氷結世界の封印が解けない！」</li><li>音 himei を鳴らす</li></ol>

<h2 id="c1100">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2883, 22, -2486)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/setblock -2912 28 -2502 minecraft:end_portal_frame 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2912 28 -2502にend_portal_frameを置く</li></ol>

<h2 id="c1087">「*閉ざされた最深部から助けを乞う悲鳴が響いた」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2889, 23, -2504)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tellraw @a[r=500] [&quot;&quot;,{&quot;text&quot;:&quot;*\u9589\u3056\u3055\u308c\u305f&quot;,&quot;color&quot;:&quot;dark_purple&quot;},{&quot;text&quot;:&quot;\u6700\u6df1\u90e8&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_blue&quot;},{&quot;text&quot;:&quot;\u304b\u3089&quot;,&quot;color&quot;:&quot;dark_purple&quot;},{&quot;text&quot;:&quot;\u52a9\u3051\u3092\u4e5e\u3046\u60b2\u9cf4&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;\u304c\u97ff\u3044\u305f\u3002&quot;,&quot;color&quot;:&quot;dark_purple&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/playsound entity.witch.death master @a[r=500] ~ ~ ~ 5.0 0.1</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players tag @e[r=500,team=!boss,tag=Enemy] add Garbage</code></td></tr><tr><td>4</td><td></td><td><code>/tp @e[type=ArmorStand,c=1] ~ ~20 ~ </code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径500m以内）に「*閉ざされた最深部から助けを乞う悲鳴が響いた。」と表示<div class="mcpv"><span class="mc-dark_purple">*閉ざされた</span><span class="mc-dark_blue mc-bold">最深部</span><span class="mc-dark_purple">から</span><span class="mc-dark_red mc-bold">助けを乞う悲鳴</span><span class="mc-dark_purple">が響いた。</span></div></li><li>音 entity.witch.death を鳴らす</li><li>エンティティ（半径500m以内、チームboss以外、タグEnemy）にタグ Garbage を付ける</li><li>エンティティ（ArmorStand、1体）を~ ~20 ~へ移動</li></ol>

<h2 id="c1099">「|||| 魂喰らいし外道ﾉ蟲 ||||」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 25, -2486)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/title @a[r=100] subtitle [&quot;&quot;,{&quot;text&quot;:&quot;||||&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;black&quot;},{&quot;text&quot;:&quot; \u9b42&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;},{&quot;text&quot;:&quot;\u55b0\u3089\u3044\u3057\u5916\u9053\uff89&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_gray&quot;},{&quot;text&quot;:&quot;\u87f2 &quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;||||&quot;,&quot;bold&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;black&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/title @a[r=100] title [&quot;&quot;,{&quot;text&quot;:&quot;VS \u0020&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_gray&quot;},{&quot;text&quot;:&quot;\u87f2&quot;,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;\u6191\u304d&quot;,&quot;color&quot;:&quot;dark_purple&quot;},{&quot;text&quot;:&quot;\u5080\u5121\u306e\u9b54\u5973&quot;,&quot;bold&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_purple&quot;}]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径100m以内）に副題で「|||| 魂喰らいし外道ﾉ蟲 ||||」<div class="mcpv"><span class="mc-black mc-bold mc-obfuscated">||||</span><span class="mc-dark_red mc-bold"> 魂</span><span class="mc-dark_gray mc-bold">喰らいし外道ﾉ</span><span class="mc-dark_green mc-bold">蟲 </span><span class="mc-black mc-bold mc-obfuscated">||||</span></div></li><li>プレイヤー全員（半径100m以内）に大きく「VS  蟲憑き傀儡の魔女」<div class="mcpv"><span class="mc-dark_gray mc-bold mc-italic mc-underlined">VS  </span><span class="mc-dark_green">蟲</span><span class="mc-dark_purple">憑き</span><span class="mc-dark_purple mc-bold mc-underlined">傀儡の魔女</span></div></li></ol>

<h2 id="c1106">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2872, 45, -2440)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @p -2881 51 -2438</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーを-2881 51 -2438へ移動</li></ol>

<h2 id="c1103">「賢者の持つ「天文台の鍵」が必要です！」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2892, 45, -2438)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clear @a[r=10] minecraft:tripwire_hook 0 0 {display:{Name:&quot;§f§l天文台の鍵&quot;}}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tp @a[r=10] -2882 101 -2535 0 0</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @p[r=10] {&quot;text&quot;:&quot;賢者の持つ「天文台の鍵」が必要です！&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}</code></td></tr><tr><td>4</td><td></td><td><code></code></td></tr><tr><td>5</td><td></td><td><code></code></td></tr><tr><td>6</td><td></td><td><code></code></td></tr><tr><td>7</td><td></td><td><code></code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径10m以内）の持ち物からtripwire_hookを消す</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（半径10m以内）を-2882 101 -2535へ移動</li><li>最寄りのプレイヤー（半径10m以内）に「賢者の持つ「天文台の鍵」が必要です！」と表示<div class="mcpv"><span class="mc-red mc-bold">賢者の持つ「天文台の鍵」が必要です！</span></div></li></ol>

<h2 id="c1105">「大図書館の奥底に眠る「禁書庫の鍵」が必要です」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2874, 45, -2438)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clear @a[r=10] minecraft:tripwire_hook 0 0 {display:{Name:&quot;§4§l禁書庫の鍵&quot;}}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tp @a[r=10] -2872 46 -2438</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @a[r=10] {&quot;text&quot;:&quot;大図書館の奥底に眠る「禁書庫の鍵」が必要です！&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径10m以内）の持ち物からtripwire_hookを消す</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（半径10m以内）を-2872 46 -2438へ移動</li><li>プレイヤー全員（半径10m以内）に「大図書館の奥底に眠る「禁書庫の鍵」が必要です！」と表示<div class="mcpv"><span class="mc-red mc-bold">大図書館の奥底に眠る「禁書庫の鍵」が必要です！</span></div></li></ol>

<h2 id="c1104">「エンダーチェスト内を含む、アイテム持ち込み禁」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2870, 45, -2438)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] remove busata</code></td></tr><tr><td>2</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {Inventory:[{}]}</code></td></tr><tr><td>3</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {EnderItems:[{}]}</code></td></tr><tr><td>4</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /tellraw @a[tag=busata,r=3] {&quot;text&quot;:&quot;エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}</code></td></tr><tr><td>5</td><td></td><td><code>/execute @p[tag=!busata,r=10] ~ ~ ~ /tp @p[tag=!busata,r=0] -2893 10 -2512</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）にタグ busata を外す</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{Inventory:[{}]}に合う物）にタグ busata を付ける</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{EnderItems:[{}]}に合う物）にタグ busata を付ける</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（タグbusata、半径3m以内）に「エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！」と表示<div class="mcpv"><span class="mc-red mc-bold">エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！</span></div></li><li>最寄りのプレイヤー（タグbusataなし、半径10m以内）の位置で：最寄りのプレイヤー（タグbusataなし、半径0m以内）を-2893 10 -2512へ移動</li></ol>

<h2 id="c1102">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 46, -2464)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @p[r=5] ~ ~0.5 ~9</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径5m以内）を~ ~0.5 ~9へ移動</li></ol>

<h2 id="c1101">「エンダーチェスト内を含む、アイテム持ち込み禁」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 46, -2457)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>9個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] remove busata</code></td></tr><tr><td>3</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {Inventory:[{}]}</code></td></tr><tr><td>4</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {EnderItems:[{}]}</code></td></tr><tr><td>5</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /tellraw @a[tag=busata,r=3] {&quot;text&quot;:&quot;エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}</code></td></tr><tr><td>6</td><td></td><td><code>/execute @p[r=10] ~ ~ ~ /tp @a[tag=!busata,r=1] ~ ~0.5 ~-10</code></td></tr><tr><td>7</td><td></td><td><code>OwO</code></td></tr><tr><td>8</td><td></td><td><code>UxU</code></td></tr><tr><td>9</td><td></td><td><code>こっちみんな^w^</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）にタグ busata を外す</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{Inventory:[{}]}に合う物）にタグ busata を付ける</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{EnderItems:[{}]}に合う物）にタグ busata を付ける</li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（タグbusata、半径3m以内）に「エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！」と表示<div class="mcpv"><span class="mc-red mc-bold">エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！</span></div></li><li>最寄りのプレイヤー（半径10m以内）の位置で：プレイヤー全員（タグbusataなし、半径1m以内）を~ ~0.5 ~-10へ移動</li></ol>

<h2 id="c1094">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2880, 59, -2503)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2879 64 -2510 -2883 66 -2512 minecraft:stained_glass 15</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2879 64 -2510〜-2883 66 -2512をstained_glassで埋める</li></ol>

<h2 id="c1090">fill・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2883, 62, -2508)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2879 64 -2510 -2883 66 -2510 minecraft:air 0</code></td></tr><tr><td>2</td><td></td><td><code>/playsound minecraft:block.anvil.land master @a[r=100]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2879 64 -2510〜-2883 66 -2510をairで埋める</li><li>音 minecraft:block.anvil.land を鳴らす</li></ol>

<h2 id="c1091">fill・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2881, 62, -2508)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2883 66 -2511 -2879 64 -2511 minecraft:air 0</code></td></tr><tr><td>2</td><td></td><td><code>/playsound minecraft:block.anvil.land master @a[r=100]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2883 66 -2511〜-2879 64 -2511をairで埋める</li><li>音 minecraft:block.anvil.land を鳴らす</li></ol>

<h2 id="c1095">fill・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2879, 62, -2508)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2883 66 -2512 -2879 64 -2512 minecraft:air 0</code></td></tr><tr><td>2</td><td></td><td><code>/playsound minecraft:block.anvil.land master @a[r=100]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2883 66 -2512〜-2879 64 -2512をairで埋める</li><li>音 minecraft:block.anvil.land を鳴らす</li></ol>

<h2 id="c1081">宵闇</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2879, 63, -2521)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon Skeleton ~ ~1 ~ {CustomName:&quot;Entity_team=boss_cord-001[name=Rumia]&quot;,CustomNameVisible:1,SkeletonType:2,HandItems:[{id:iron_sword,Count:1,tag:{display:{Name:&quot;贋作『ダーインスレイヴ』&quot;},ench:[{id:16,lvl:45}]}},{}],Attributes:[{Name:generic.maxHealth,Base:600},{Name:generic.armor,Base:20}],Health:600.0f}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>Skeletonを~ ~1 ~に出す（名前「Entity_team=boss_cord-001[name=Rumia]」）</li></ol>

<h2 id="c1084">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2877, 64, -2521)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock -2879 64 -2521 air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2879 64 -2521にairを置く</li></ol>

<h2 id="c1074">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2875, 65, -2539)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2878 64 -2539 -2873 68 -2542 minecraft:air 0 destroy</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2878 64 -2539〜-2873 68 -2542をairで埋める</li></ol>

<h2 id="c1085">summon・say</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2880, 66, -2523)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon VillagerGolem -2882 65 -2535 {CustomName:&quot;錆びれた鉄獅子&quot;,CustomNameVisible:1b,Tags:[&quot;Enemy&quot;],PlayerCreated:0,ArmorItems:[{},{},{},{id:redstone_block,Count:1b,tag:{CanPlaceOn:[&quot;minecraft:command_block&quot;],HideFlags:1,display:{Name:&quot;§c§l§n賢者の石§r&quot;,Lore:[&quot;§f秘術を用いて創られた魔結晶&quot;, &quot;§f膨大な魔力が内包されている&quot;, &quot;§fゴーレムの§c核§fとして使われたようだ。§r&quot;]},ench:[{id:0s,lvl:20s}]}}],ArmorDropChances:[0.0F,0.0F,0.0F,1.0F],Attributes:[{Name:generic.maxHealth,Base:1000},{Name:generic.movementSpeed,Base:0.4d},{Name:generic.followRange,Base:64d}],Health:1000.0f,DeathLootTable:&quot;empty&quot;}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/say 領域ﾆ…生体反応…スキャン開始…侵入者…排除ス…ﾙ…!!</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>VillagerGolemを-2882 65 -2535に出す（名前「錆びれた鉄獅子」）</li><li><b>（前が成功した時だけ）</b>チャットに「領域ﾆ…生体反応…スキャン開始…侵入者…排除ス…ﾙ…!!」</li></ol>

<h2 id="c1086">scoreboard・say</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2877, 66, -2523)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @e[type=VillagerGolem,r=64] add Garbage</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/say 我ガ…主。静寂…邪魔スルナ…二度ト来ルナ…</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（VillagerGolem、半径64m以内）にタグ Garbage を付ける</li><li><b>（前が成功した時だけ）</b>チャットに「我ガ…主。静寂…邪魔スルナ…二度ト来ルナ…」</li></ol>

<h2 id="c1072">entitydata・particle</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2889, 78, -2537)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[r=50,c=10] {Item:{tag:{HideFlags:0}}}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/particle happyVillager ~ ~5 ~ 5 5 5 0 1000 normal</code></td></tr><tr><td>3</td><td></td><td><code>/entitydata @e[r=20,type=Item,c=10] {Glowing:1b,NoGravity:1b,Age:3,PickupDelay:120}</code></td></tr><tr><td>4</td><td></td><td><code>/playsound minecraft:entity.player.levelup record @a[r=20]</code></td></tr><tr><td>5</td><td></td><td><code>/tp @e[r=50,type=Item,c=10] -2889 82 -2537</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（半径50m以内、10体）のデータを書き換える</li><li><b>（前が成功した時だけ）</b>粒子 happyVillager</li><li>エンティティ（半径20m以内、Item、10体）のデータを書き換える</li><li>音 minecraft:entity.player.levelup を鳴らす</li><li>エンティティ（半径50m以内、Item、10体）を-2889 82 -2537へ移動</li></ol>

<h2 id="c1071">entitydata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2889, 79, -2537)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[r=5,c=1] {Item:{tag:{HideFlags:0}}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（半径5m以内、1体）のデータを書き換える</li></ol>

<h2 id="c1082">「ワープクリスタル【大図書館 初期地点】が開通」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2873, 79, -2528)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c475">summon・clone</a> <small>(-1890,6,-98)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1890 6 -98 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr><tr><td>2</td><td></td><td><code>/fill -2872 80 -2528 -2870 82 -2526 air 0 replace barrier</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @a {&quot;text&quot;:&quot;ワープクリスタル【大図書館 初期地点】が開通した。&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1890 6 -98）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li><li>-2872 80 -2528〜-2870 82 -2526をairで埋める（barrierだけ）</li><li>プレイヤー全員に「ワープクリスタル【大図書館 初期地点】が開通した。」と表示<div class="mcpv"><span class="mc-aqua">ワープクリスタル【大図書館 初期地点】が開通した。</span></div></li></ol>

<h2 id="c1080">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2883, 79, -2523)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @e[c=3,r=3,type=!Player] ~ ~ ~ ~90 ~</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（3体、半径3m以内、種類がPlayer以外）を~ ~ ~へ移動</li></ol>

<h2 id="c1073">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 100, -2533)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s10.html#c1079">「* 大図書館天文台 座標 の解読に成功しまし」</a> <small>(-2882,104,-2528)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2882 100 -2528 -2882 103 -2528 minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2882 100 -2528〜-2882 103 -2528をredstone_blockで埋める</li></ol>

<h2 id="c1083">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2880, 100, -2528)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -2912 100 -2544 -2912 103 -2544 minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-2912 100 -2544〜-2912 103 -2544をredstone_blockで埋める</li></ol>

<h2 id="c1079">「* 大図書館天文台 座標 の解読に成功しまし」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 104, -2528)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>9個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s10.html#c1073">fill</a> <small>(-2882,100,-2533)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/gamerule reducedDebugInfo false</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a [&quot;&quot;,{&quot;text&quot;:&quot;*&quot;},{&quot;text&quot;:&quot; 大図書館天文台 &quot;,&quot;color&quot;:&quot;yellow&quot;},{&quot;text&quot;:&quot;座標 &quot;,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;の解読に成功しました。&quot;}]</code></td></tr><tr><td>3</td><td></td><td><code>/particle endRod ~ ~5 ~ 5 5 5 0 1000 normal</code></td></tr><tr><td>4</td><td></td><td><code>/playsound minecraft:entity.player.levelup record @a[r=20]</code></td></tr><tr><td>5</td><td></td><td><code>/time set 0</code></td></tr><tr><td>6</td><td></td><td><code>/playsound entity.minecart.inside master @a ~ ~ ~ 0.5 0.75 0.2</code></td></tr><tr><td>7</td><td></td><td><code>/toggledownfall</code></td></tr><tr><td>8</td><td></td><td><code>/execute @a ~ ~ ~ /particle dripWater ~ ~8 ~ 15 1 15 0 3000 normal</code></td></tr><tr><td>9</td><td></td><td><code>/fill -2882 100 -2528 -2882 103 -2528 minecraft:lapis_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ゲームルール reducedDebugInfo を false に</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「* 大図書館天文台 座標 の解読に成功しました。」と表示<div class="mcpv">*<span class="mc-yellow"> 大図書館天文台 </span><span class="mc-dark_green">座標 </span>の解読に成功しました。</div></li><li>粒子 endRod</li><li>音 minecraft:entity.player.levelup を鳴らす</li><li>時刻をset 0</li><li>音 entity.minecart.inside を鳴らす</li><li>プレイヤー全員の位置で：粒子 dripWater</li><li>-2882 100 -2528〜-2882 103 -2528をlapis_blockで埋める</li></ol>

<h2 id="c1077">entitydata・particle</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 106, -2520)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[r=50,c=10] {Item:{tag:{HideFlags:0}}}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/particle happyVillager ~ ~5 ~ 5 5 5 0 1000 normal</code></td></tr><tr><td>3</td><td></td><td><code>/entitydata @e[r=20,type=Item,c=10] {Glowing:1b,NoGravity:1b,Age:3,PickupDelay:120}</code></td></tr><tr><td>4</td><td></td><td><code>/playsound minecraft:entity.player.levelup record @a[r=20]</code></td></tr><tr><td>5</td><td></td><td><code>/tp @e[r=50,type=Item,c=10] -2882 110 -2520</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（半径50m以内、10体）のデータを書き換える</li><li><b>（前が成功した時だけ）</b>粒子 happyVillager</li><li>エンティティ（半径20m以内、Item、10体）のデータを書き換える</li><li>音 minecraft:entity.player.levelup を鳴らす</li><li>エンティティ（半径50m以内、Item、10体）を-2882 110 -2520へ移動</li></ol>

<h2 id="c1075">entitydata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2882, 107, -2520)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata @e[r=5,c=1] {Item:{tag:{HideFlags:0}}}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（半径5m以内、1体）のデータを書き換える</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
