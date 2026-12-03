---
layout: tusbneo
title: "羊毛世界 (Wool)：小さな仕掛け"
description: "羊毛世界 (Wool)：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 羊毛世界 (Wool)：小さな仕掛け</div>

# 羊毛世界 (Wool)：小さな仕掛け

チェーン 13 本・コマンド 43 個。

<ul class="toc"><li><a href="#c32">「羊毛を削除しました」</a></li><li><a href="#c614">effect</a></li><li><a href="#c607">クリムゾンアイ</a></li><li><a href="#c616">execute</a></li><li><a href="#c35">give・playsound</a></li><li><a href="#c613">blockdata・fill</a></li><li><a href="#c609">summon・playsound</a></li><li><a href="#c33">give・playsound</a></li><li><a href="#c605">give・playsound</a></li><li><a href="#c606">give・playsound</a></li><li><a href="#c611">blockdata</a></li><li><a href="#c34">give・playsound</a></li><li><a href="#c36">「エンダーチェスト内を除く アイテム持ち込み禁」</a></li></ul>

<h2 id="c32">「羊毛を削除しました」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1528, 21, -1980)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/clear @a[x=-1544,y=0,z=-2006,dx=31,dy=31,dz=31,m=!c] wool 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/say ブロック使わずに普通にアスレしてほしいな</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/tellraw @a[x=-1544,y=0,z=-2006,dx=31,dy=31,dz=31,m=!c] {&quot;text&quot;:&quot;羊毛を削除しました&quot;}</code></td></tr><tr><td>4</td><td></td><td><code>/testforblock -1528 22 -1980 air 0</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/setblock -1528 13 -1990 air</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/fill ~ ~ ~ ~ ~5 ~ stained_hardened_clay 15</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（モード!c、範囲内）の持ち物からwoolを消す</li><li><b>（前が成功した時だけ）</b>チャットに「ブロック使わずに普通にアスレしてほしいな」</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（モード!c、範囲内）に「羊毛を削除しました」と表示<div class="mcpv">羊毛を削除しました</div></li><li>-1528 22 -1980がairか調べる</li><li><b>（前が成功した時だけ）</b>-1528 13 -1990にairを置く</li><li><b>（前が成功した時だけ）</b>~ ~ ~〜~ ~5 ~をstained_hardened_clayで埋める</li></ol>

<h2 id="c614">effect</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1540, 148, -2098)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/effect @a[r=8,m=!c] minecraft:blindness 8 1</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/effect @a[r=8,m=!c] minecraft:wither 5 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径8m以内、モード!c）にblindness（8秒・強さ2）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（半径8m以内、モード!c）にwither（5秒・強さ2）</li></ol>

<h2 id="c607">クリムゾンアイ</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1553, 92, -2208)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~-1.4999 ~ {NoGravity:1b,HurtByTimestamp:0,Attributes:[0:{Base:20.0d,Name:&quot;generic.maxHealth&quot;},1:{Base:0.0d,Name:&quot;generic.knockbackResistance&quot;},2:{Base:0.699999988079d,Name:&quot;generic.movementSpeed&quot;},3:{Base:0.0d,Name:&quot;generic.armor&quot;},4:{Base:0.0d,Name:&quot;generic.armorToughness&quot;}],Invulnerable:1b,FallFlying:0b,ShowArms:0b,PortalCooldown:0,AbsorptionAmount:0.0f,FallDistance:0.0f,DisabledSlots:0,DeathTime:0s,Pose:{},Invisible:1b,Tags:[0:&quot;TypeChecked&quot;,1:&quot;SystemEntity&quot;,2:&quot;Spawner&quot;],Small:1b,Health:20.0f,Air:300s,OnGround:0b,Marker:1b,Rotation:[0:0.0f,1:0.0f],NoBasePlate:1b,HurtTime:0s,Fire:0s,Passengers:[0:{CustomDisplayTile:1b,Invulnerable:1b,PortalCooldown:0,FallDistance:0.0f,id:&quot;MinecartSpawner&quot;,Tags:[0:&quot;TypeChecked&quot;,1:&quot;SystemEntity&quot;,2:&quot;SpawnerCore&quot;,3:&quot;Spawner&quot;],DisplayTile:&quot;minecraft:chorus_plant&quot;,Air:0s,OnGround:1b,Dimension:0,Rotation:[0:0.0f,1:0.0f],DisplayOffset:12,Fire:-1s,DisplayData:0,SpawnData:{id:&quot;Pig&quot;},SpawnPotentials:[{Entity:{Passengers:[0:{Passengers:[0:{Passengers:[0:{Particle:&quot;dripLava&quot;,Radius:0.55f,ReapplicationDelay:10,CustomName:&quot;滴る血&quot;,Duration:80,id:&quot;AreaEffectCloud&quot;,Effects:[0:{Duration:200,Id:7b,Amplifier:1b}],CustomNameVisible:0b},1:{Particle:&quot;take&quot;,Radius:1.7f,ReapplicationDelay:0,CustomName:&quot;クリムゾンオーラ&quot;,RadiusOnUse:0.0f,Duration:80,id:&quot;AreaEffectCloud&quot;,Effects:[0:{Duration:140,Id:17b,Amplifier:3b},1:{Duration:6,Id:12b,Amplifier:127b},2:{Duration:140,Id:4b,Amplifier:5b}]},2:{Particle:&quot;mobSpell&quot;,Radius:0.05f,ReapplicationDelay:0,CustomName:&quot;クリムゾンオーラ&quot;,Color:16711680,RadiusOnUse:0.0f,Duration:80,id:&quot;AreaEffectCloud&quot;,Effects:[]},3:{ArmorDropChances:[0:0.0f,1:0.0f,2:0.0f,3:0.0f],CustomName:&quot;Grumm&quot;,Health:220.0f,ArmorItems:[0:{},1:{},2:{},3:{id:&quot;minecraft:skull&quot;,Count:0b,tag:{SkullOwner:{Id:&quot;17e8d7dc-e770-47ef-a471-b704861aa33e&quot;,Properties:{textures:[0:{Value:&quot;eyJ0aW1lc3RhbXAiOjE0NjUzNDA5OTUwODAsInByb2ZpbGVJZCI6IjRiMjJmMDliNTM4ZjQ3ZDdiN2VhYzc5YWIyMjI3NmZkIiwicHJvZmlsZU5hbWUiOiJhbm1pbm1ha3VyYSIsInRleHR1cmVzIjp7IlNLSU4iOnsidXJsIjoiaHR0cDovL3RleHR1cmVzLm1pbmVjcmFmdC5uZXQvdGV4dHVyZS9kMjM1MjU0ZjhmNmU2OWVkNjRmNmIxNTViN2Y2N2UwNDY3OGQ3NzU5MzI2Yjc1MThlNjZhYmI5ZDhhYmEwIn19fQ==&quot;}]},Name:&quot;anminmakura&quot;}},Damage:3s}],Attributes:[0:{Base:220.0d,Name:&quot;generic.maxHealth&quot;},1:{Base:-0.55d,Modifiers:[0:{UUIDMost:8144722948526719024L,UUIDLeast:-7778190119041365872L,Amount:-2.10000008345d,Operation:2,Name:&quot;effect.moveSlowdown 13&quot;}],Name:&quot;generic.movementSpeed&quot;},2:{Base:10.0d,Name:&quot;generic.attackDamage&quot;},3:{Base:0.7d,Name:&quot;generic.knockbackResistance&quot;},4:{Base:80.0d,Name:&quot;generic.followRange&quot;}],Silent:1b,id:&quot;PigZombie&quot;,ActiveEffects:[0:{ShowParticles:0b,Duration:2147483647,Id:14b,Amplifier:127b},1:{ShowParticles:0b,Duration:2147483647,Id:12b,Amplifier:127b}]}],CustomName:&quot;クリムゾンアイ&quot;,Size:0,Attributes:[0:{Base:80.0d,Name:&quot;generic.followRange&quot;},1:{Base:0.3d,Name:&quot;generic.knockbackResistance&quot;},2:{Base:0.32d,Name:&quot;generic.movementSpeed&quot;}],Silent:1b,DeathLootTable:&quot;empty&quot;,id:&quot;LavaSlime&quot;,AbsorptionAmount:200.0f,ActiveEffects:[0:{ShowParticles:0b,Duration:2147483647,Id:1b,Amplifier:20b},1:{ShowParticles:0b,Duration:2147483647,Id:10b,Amplifier:6b},2:{ShowParticles:0b,Duration:2147483647,Id:14b,Amplifier:127b},3:{ShowParticles:0b,Duration:2147483647,Id:25b,Amplifier:-1b}]}],Health:5.0f,Attributes:[0:{Base:1.0d,Name:&quot;generic.maxHealth&quot;}],Silent:1b,id:&quot;Bat&quot;,ActiveEffects:[0:{Duration:2147483647,Id:14b,Amplifier:127b},1:{Duration:2147483647,Id:20b,Amplifier:127b}]}],Health:0.0f,DeathTime:19s,Silent:1b,id:&quot;Villager&quot;},Weight:1}],     SpawnCount:1s,     SpawnRange:4s,     MaxNearbyEntities:16s,     RequiredPlayerRange:16s,     Delay:-1s,     MinSpawnDelay:100s,     MaxSpawnDelay:600s}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~-1.4999 ~に出す（名前「滴る血」）</li></ol>

<h2 id="c616">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1540, 129, -2091)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[r=5] ~ ~ ~ /me 人は常に何かの視線を感じながら生きている。それは常に「何か」の視線でしか無い。そこには如何なる具体性も像も存在しない。だが、一体誰が己の背後に何者も存在し得ない事を保証出来るだろうか？一体誰が人の魂は誰の侵入も許さぬ神聖な不可侵領域であると嘯いた？一体誰が己が己たる部分には鵬の嘴すらも届かぬであろうと説いたというのか？偶然などはどこにも存在しない。全ては必然であり、何らかの誘導の結果引き起こされたものである。だがそれを観測出来ぬ者はそれを偶然と決めつけなければ気が済まなくなる。人は結論の出ない問いにすら答えを押し当て、前に前にと進んで来た。それが故に、盲目であった。そしてそれは自然の摂理であった。盲目につけ込む捕食者。人が人たるを狩る、人類種の天敵。それを思い付いた者がいた。数言の簡単な言葉と、その羅列。その者はそれを発見した気になった。事実その者は、それを赤い原野の奥に見出したのだ。しかしその実、その者は発見したのではなく、発見されていたのだ。その者は言葉を想い、それを目にし、それを記し、そして死した。だが死は、余りにも世界にありふれていた。その者の死は、あまりにありふれた死の中に埋もれてしまった。その死が持つ真の意味に何者かが気付いていれば、その何者かはその者を単なる異常者とは見なさなかったであろう。意味不明な言葉を呟き続ける狂人ではなく、心を何かに貪られた残骸であり、その何かの涎をべっとりと張り付かせた残滓であったと気付いただろう。しかし、何もかもは遅過ぎた。人々はあまりに盲目であった。何度となく繰り返されて来た狩りに、誰一人として気付く者が無かった。それは緋色の鳥。祝詞によって封じられ、祝詞を利用し力を得た、意識界を飛ぶ鳥。やがて、それは力を得た。精神を、魂を喰らったそれはより広く拡大し、より多くの人々を見つけた。それの言葉も、それを知らぬ者も、一切の無知でしか無かった者すらそれの視線の先にあった。あらゆる人々が、正常な生活の中にそれの存在を感じ取っていた。あらゆる人々が、それに見つかっていた。視線を感じる。赤い視線を。声が聞こえる。赤い言葉が。風を感じる。あの原野を吹く風だ。奴の翼が起こす風だ！そして、あらゆる人々は後ろを振り向いた。自身を見つめる者を見つめ返さんとばかりに。そこにいる何かは蠢き、震え、射抜かんばかりの視線を注ぎ込んだ。そしてあらゆる人々が、その姿を見た。あらゆる人々がそれを──奴の姿を認識したのだ。認識は像を結び、観測は形を与える。それはまさに認識界から現界へとまろび出た一羽の鳥。認識の鳥！あらゆる人々が奴を見つめ、見つめ返された。そして奴を認識し、脳の片隅にのみ存在した奴を己の意識界一杯へと拡大した。あらゆる人々が！そしてそれは、遂にあらゆる人々の眼前に存在を得た！おお、今こそ来ませり！　其は一人一人の心であり、共有された意識界の王。緋色の鳥は来り！　魂の合流点に棲みし精神の支配者。緋色の原野は拡がれり！　緋色よ来れ！　この世界は汝の鳥籠と同義なれば。　全ての人々よ見るべし！　汝の眼に映るは赤き空、赤き草土、赤き廃墟なり！　緋色の鳥が棲みし世界に覆われた汝の世界なり！　歌い上げよ。彼の鳥が気まぐれに汝らの魂を貪るためのみに存在する、それが世界なのだ！そして彼の鳥は最後の一人を嚥下した後に、飛び立つだろう。人を、人外を、神を貪り、長い咆哮の後に飛び発つだろう。赤き星を残して、意識界の更に深層へと飛び断つだろう。深き混沌へと身を投じ、狂乱の儀式に囲まれて眠りに就くだろう。星が再生し、再び命が地に溢れるその時まで──　　　──緋色の鳥よ　未だ発たぬ</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径5m以内）の位置で：me 人は常に何かの視線を感じながら生きている。それは常に「何か」の視線でしか無い。そこには如何なる具体性も像も存在しない。だが、一体誰が己の背後に何者も存在し</li></ol>

<h2 id="c35">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1296, 134, -2215)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,WhiteSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§f§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§f§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 95</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§f§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c613">blockdata・fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1692, 173, -2109)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata ~ ~1 ~ {auto:false}</code></td></tr><tr><td>2</td><td></td><td><code>/fill -156 186 -63 -154 186 -61 minecraft:double_stone_slab 8</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~1 ~のブロックのデータを {auto:false} にする</li><li>-156 186 -63〜-154 186 -61をdouble_stone_slabで埋める</li></ol>

<h2 id="c609">summon・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1692, 174, -2109)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>11個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>2</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>3</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>4</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>5</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>6</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>7</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>8</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>9</td><td></td><td><code>/summon FallingSand ~ 186 ~ {Block:double_stone_slab,Motion:[0d,0.6d,0.3d]}</code></td></tr><tr><td>10</td><td></td><td><code>/playsound minecraft:entity.generic.explode master @a[r=16] -154 186 -62</code></td></tr><tr><td>11</td><td></td><td><code>/particle hugeexplosion -154 186 -62 0 0 0 0 1 force</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>FallingSandを~ 186 ~に出す</li><li>音 minecraft:entity.generic.explode を鳴らす</li><li>粒子 hugeexplosion</li></ol>

<h2 id="c33">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1524, 178, -1882)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,LightBlueSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§b§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§b§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 12383</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§b§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c605">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1614, 181, -1960)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,PinkSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§d§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§d§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 24671</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§d§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c606">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1631, 183, -2199)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,GreenSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§2§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§2§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 53343</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§2§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c611">blockdata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1692, 183, -2107)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata -156 174 -61 {auto:true}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-156 174 -61のブロックのデータを {auto:true} にする</li></ol>

<h2 id="c34">give・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1332, 194, -1876)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @p[dy=2] minecraft:armor_stand 1 0 {EntityTag:{Tags:[SignStand,OrangeSealBreaker,TypeChecked]},Invisible:true,Invulnerable:true,NoGravity:true,display:{Lore:[0:&quot;§4ﾚｯﾄﾞｽﾄｰﾝﾌﾞﾛｯｸ§eに貼り付けて起動すると&quot;,1:&quot;§6§lAdv.ｴﾘｱ§eの§6§l色ガラス§eで覆われている&quot;,2:&quot;§e封印を解除する事ができる。&quot;,],Name:&quot;§6§l解結晶の印板&quot;,},CanPlaceOn:[0:&quot;minecraft:redstone_block&quot;,],ench:[],RepairCost:1000000000}</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.glass.break master @a[r=16] ~ ~3 ~ 10 0.8 1</code></td></tr><tr><td>3</td><td></td><td><code>/particle blockcrack ~ ~4 ~ 1 0.1 1 0.7 300 force @a[r=16] 4191</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（範囲内）にarmor_stand×1（「§6§l解結晶の印板」）</li><li>音 block.glass.break を鳴らす</li><li>粒子 blockcrack</li></ol>

<h2 id="c36">「エンダーチェスト内を除く アイテム持ち込み禁」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1480, 215, -2078)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @a[x=-1482,y=218,z=-2080,dx=2,dy=1,dz=2] add BringError {Inventory:[{}]}</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players tag @a[x=-1482,y=218,z=-2080,dx=2,dy=1,dz=2,tag=!BringError] remove sheep</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @a[x=-1482,y=218,z=-2080,dx=2,dy=1,dz=2,tag=BringError] {&quot;text&quot;:&quot;エンダーチェスト内を除く\nアイテム持ち込み禁止エリアです！&quot;,&quot;color&quot;:&quot;red&quot;,&quot;bold&quot;:&quot;true&quot;}</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/scoreboard players tag @a[x=-1482,y=218,z=-2080,dx=2,dy=1,dz=2,tag=BringError] remove BringError</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（範囲内）（{Inventory:[{}]}に合う物）にタグ BringError を付ける</li><li>プレイヤー全員（タグBringErrorなし、範囲内）にタグ sheep を外す</li><li>プレイヤー全員（タグBringError、範囲内）に「エンダーチェスト内を除く
アイテム持ち込み禁止エリアです！」と表示<div class="mcpv"><span class="mc-red mc-bold">エンダーチェスト内を除く<br>アイテム持ち込み禁止エリアです！</span></div></li><li><b>（前が成功した時だけ）</b>プレイヤー全員（タグBringError、範囲内）にタグ BringError を外す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
