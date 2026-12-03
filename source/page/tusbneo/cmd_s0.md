---
layout: tusbneo
title: "ガリバーランド：小さな仕掛け"
description: "ガリバーランド：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ガリバーランド：小さな仕掛け</div>

# ガリバーランド：小さな仕掛け

チェーン 8 本・コマンド 28 個。

<ul class="toc"><li><a href="#c1245">give・playsound</a></li><li><a href="#c1246">give・playsound</a></li><li><a href="#c1250">give・playsound</a></li><li><a href="#c1248">give・playsound</a></li><li><a href="#c1249">give・playsound</a></li><li><a href="#c1247">give・playsound</a></li><li><a href="#c1244">give・playsound</a></li><li><a href="#c31">particle・playsound</a></li></ul>

<h2 id="c1245">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (127, 46, 707)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,BlueSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§9§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§9§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 45151</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§9§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c1246">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (131, 61, 774)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,BlueSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§9§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§9§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 45151</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§9§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c1250">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (71, 61, 794)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,YellowSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§e§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§e§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 2 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 16479</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§e§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c1248">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (72, 61, 794)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,YellowSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§e§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§e§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 2 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 16479</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§e§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c1249">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (71, 61, 795)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,YellowSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§e§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§e§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 2 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 16479</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§e§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c1247">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (72, 61, 795)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,YellowSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§e§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§e§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 2 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 16479</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§e§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c1244">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (54, 63, 699)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,RedSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§c§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§c§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 1.5 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 57439</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§c§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c31">particle・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-34, 74, 764)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.end_gateway.spawn master @a[r=32] -35 71 762 3 1.4 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle hugeexplosion -35 71 762 0 1 0 0 5 force</code></td></tr><tr><td>4</td><td></td><td><code>/particle explode -29 77 762 1.2 1.2 1.2 0 300</code></td></tr><tr><td>5</td><td></td><td><code>/tp @e[tag=CannonBullet] ~6 ~6 ~</code></td></tr><tr><td>6</td><td></td><td><code>/entitydata @e[tag=CannonBullet] {Motion:[1.4d,1.4d,0d],Tags:[Cannon,FloatingRequired,SystemEntity,TypeChecked],FallDistance:-1000f}</code></td></tr><tr><td>7</td><td></td><td><code>/summon Item -34.2 71.0 762 {PickupDelay:32767s,Age:-32768s,Invulnerable:true,Item:{id:minecraft:fire_charge,Count:1b},Tags:[CannonBullet,SystemEntity,TypeChecked],Passengers:[{id:EntityHorse,Tags:[CannonSeat,FloatingRequired,SystemEntity,TypeChecked],ActiveEffects:[{Id:14b,Duration:2147483647,Amplifier:0b,ShowParticles:false}],Rotation:[-90f,-10f],Silent:true,Tame:true,Invulnerable:true}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 block.end_gateway.spawn を鳴らす</li><li>粒子 hugeexplosion</li><li>粒子 explode</li><li>エンティティ（タグCannonBullet）を~6 ~6 ~へ移動</li><li>エンティティ（タグCannonBullet）のデータを書き換える</li><li>Itemを-34.2 71.0 762に出す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
