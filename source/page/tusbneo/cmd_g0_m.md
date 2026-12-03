---
layout: tusbneo
title: "交易島・システム区画 (スポーン)：親クロック"
description: "交易島・システム区画 (スポーン)：親クロック"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 交易島・システム区画 (スポーン)：親クロック</div>

# 交易島・システム区画 (スポーン)：親クロック

チェーン 18 本・コマンド 18 個。

<ul class="toc"><li><a href="#c46">セルフクロック</a></li><li><a href="#c103">scoreboard</a></li><li><a href="#c99">ベッド処理</a></li><li><a href="#c102">scoreboard</a></li><li><a href="#c105">testfor</a></li><li><a href="#c100">忍者スキル（CurrentMode 2220〜2229）</a></li><li><a href="#c101">execute</a></li><li><a href="#c104">testfor</a></li><li><a href="#c200">剣士スキル（ActivatedSkill 1000〜1199）</a></li><li><a href="#c199">狩人スキル（ActivatedSkill 3000〜3199）</a></li><li><a href="#c266">黒魔道士スキル（ActivatedSkill 5000〜5199）</a></li><li><a href="#c345">execute</a></li><li><a href="#c344">空</a></li><li><a href="#c343">空</a></li><li><a href="#c342">execute</a></li><li><a href="#c403">scoreboard</a></li><li><a href="#c404">scoreboard</a></li><li><a href="#c447">メインクロック</a></li></ul>

<h2 id="c46">セルフクロック</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -200)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c46">セルフクロック</a> <small>(-1924,4,-200)</small><br><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_m.html#c46">セルフクロック</a> <small>(-1924,4,-200)</small><br><a href="cmd_g0_0.html#c80">セルフクロック</a> <small>(-1920,4,-200)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~-4 ~ ~ ~-4 ~ ~ ~ ~ ~ filtered force minecraft:command_block 5 ###セルフクロック</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-4 ~ ~〜~-4 ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c103">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -192)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_1.html#c176">「まもる君「それは(&#x27;ω&#x27;乂)ﾀﾞﾒｰ!!」 」</a> <small>(-1920,4,-192)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players reset @a[score_MPConsumption_min=0] MPConsumption</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（MPConsumption≥0）の MPConsumption を消す</li></ol>

<h2 id="c99">ベッド処理</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -189)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_3.html#c147">ベッド処理</a> <small>(-1920,8,-189)</small><br><a href="cmd_g0_2.html#c148">ベッド処理</a> <small>(-1920,4,-189)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[score_SleepInBed_min=1,c=1] ~ ~ ~ /execute 0-0-1-0-1 ~ 8 -189 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block 5 ###ベッド処理</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（SleepInBed≥1、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（~ 8 -189）で：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c102">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -184)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_4.html#c118">execute・scoreboard</a> <small>(-1920,4,-184)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @a[tag=Mokuso,score_WalkOneCm_min=5] add MokusoEnd</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（WalkOneCm≥5、タグMokuso）にタグ MokusoEnd を付ける</li></ol>

<h2 id="c105">testfor</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -181)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_5.html#c161">scoreboard・execute</a> <small>(-1920,4,-181)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testfor @a[score_DamageDealt_min=0,c=1]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（DamageDealt≥0、1体）がいるか調べる</li></ol>

<h2 id="c100">忍者スキル（CurrentMode 2220〜2229）</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -180)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_6.html#c130">忍者スキル（CurrentMode 2220〜2229）</a> <small>(-1920,4,-180)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @a[score_CurrentMode_min=2220,score_CurrentMode=2229,score_SneakTime_min=0] add UseMode {OnGround:true}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（CurrentMode 2220〜2229、SneakTime≥0）（{OnGround:true}に合う物）にタグ UseMode を付ける</li></ol>

<h2 id="c101">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -178)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_7.html#c137">「スキルを設定していなかった！」</a> <small>(-1920,4,-178)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[score_UseSpawnEgg_min=1] ~ ~ ~ /execute @e[r=6,tag=RewardEgg] ~ ~ ~ /playsound entity.player.levelup master @a[r=16] ~ ~ ~ 2 1.8 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（UseSpawnEgg≥1）の位置で：エンティティ（半径6m以内、タグRewardEgg）の位置で：音 entity.player.levelup を鳴らす</li></ol>

<h2 id="c104">testfor</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -177)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_8.html#c173">「エナジーセーブの効果が切れた。」</a> <small>(-1920,4,-177)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/testfor @a[score_ActivatedSkill_min=1,score_Sneaking_min=1,c=1]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（ActivatedSkill≥1、Sneaking≥1、1体）がいるか調べる</li></ol>

<h2 id="c200">剣士スキル（ActivatedSkill 1000〜1199）</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -175)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_9.html#c247">剣士スキル（ActivatedSkill 1000〜1199）</a> <small>(-1920,4,-175)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[score_ActivatedSkill_min=1000,score_ActivatedSkill=1199,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1919 3 -175 /fill ~ ~ ~ ~5 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（ActivatedSkill 1000〜1199、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1919 3 -175）で：~ ~ ~〜~5 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li></ol>

<h2 id="c199">狩人スキル（ActivatedSkill 3000〜3199）</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -167)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_10.html#c245">狩人スキル（ActivatedSkill 3000〜3199）</a> <small>(-1920,4,-167)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[score_ActivatedSkill_min=3000,score_ActivatedSkill=3199,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1919 3 -167 /fill ~ ~ ~ ~8 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（ActivatedSkill 3000〜3199、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1919 3 -167）で：~ ~ ~〜~8 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li></ol>

<h2 id="c266">黒魔道士スキル（ActivatedSkill 5000〜5199）</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -157)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_11.html#c273">黒魔道士スキル（ActivatedSkill 5000〜5199）</a> <small>(-1920,4,-157)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[score_ActivatedSkill_min=5000,score_ActivatedSkill=5199,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1919 3 -157 /fill ~ ~ ~ ~10 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（ActivatedSkill 5000〜5199、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1919 3 -157）で：~ ~ ~〜~10 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li></ol>

<h2 id="c345">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -144)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_12.html#c371">MWC更新</a> <small>(-1920,4,-144)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[tag=UpdateRandom] ~ ~ ~ /scoreboard players operation @a[c=1] Random = @a[c=1] RndMWC</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（タグUpdateRandom）の位置で：プレイヤー全員（1体）の Random ＝ プレイヤー全員（1体）の RndMWC</li></ol>

<h2 id="c344">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -143)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_13.html#c375">忍者スキル（ActivatedSkill 2200〜2209）</a> <small>(-1920,4,-143)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c343">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -138)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_14.html#c357">ディア</a> <small>(-1920,4,-138)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c342">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -135)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_15.html#c374">「*深淵様「..............来タカ」</a> <small>(-1920,4,-135)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[score_UseArmorStand_min=1] ~ ~ ~ /testfor @e[r=6,tag=SignStand]</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（UseArmorStand≥1）の位置で：エンティティ（半径6m以内、タグSignStand）がいるか調べる</li></ol>

<h2 id="c403">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -125)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_16.html#c411">「まもる君「それは(&#x27;ω&#x27;乂)ﾀﾞﾒｰ!!」 」</a> <small>(-1920,4,-125)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @a add rainbow {FallFlying:true,Inventory:[{Slot:102b,tag:{liberty:true}}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（{FallFlying:true,Inventory:[{Slot:102b,tag:{liberty:true}}]}に合う物）にタグ rainbow を付ける</li></ol>

<h2 id="c404">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -113)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_17.html#c428">スキル名表示呼び出し</a> <small>(-1920,4,-113)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players test #ReserveShowSkill Global 1 *</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#ReserveShowSkillの Global が 1〜* か調べる</li></ol>

<h2 id="c447">メインクロック</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1924, 4, -111)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_m.html#c46">セルフクロック</a> <small>(-1924,4,-200)</small><br><a href="cmd_g0_m.html#c99">ベッド処理</a> <small>(-1924,4,-189)</small><br><a href="cmd_g0_m.html#c100">忍者スキル（CurrentMode 2220〜2229）</a> <small>(-1924,4,-180)</small><br><a href="cmd_g0_m.html#c101">execute</a> <small>(-1924,4,-178)</small><br><a href="cmd_g0_m.html#c102">scoreboard</a> <small>(-1924,4,-184)</small><br><a href="cmd_g0_m.html#c103">scoreboard</a> <small>(-1924,4,-192)</small><br><a href="cmd_g0_m.html#c104">testfor</a> <small>(-1924,4,-177)</small><br><a href="cmd_g0_m.html#c105">testfor</a> <small>(-1924,4,-181)</small><br><a href="cmd_g0_m.html#c199">狩人スキル（ActivatedSkill 3000〜3199）</a> <small>(-1924,4,-167)</small><br><a href="cmd_g0_m.html#c200">剣士スキル（ActivatedSkill 1000〜1199）</a> <small>(-1924,4,-175)</small><br><a href="cmd_g0_m.html#c266">黒魔道士スキル（ActivatedSkill 5000〜5199）</a> <small>(-1924,4,-157)</small><br><a href="cmd_g0_m.html#c342">execute</a> <small>(-1924,4,-135)</small><br><a href="cmd_g0_m.html#c343">空</a> <small>(-1924,4,-138)</small><br><a href="cmd_g0_m.html#c344">空</a> <small>(-1924,4,-143)</small><br><a href="cmd_g0_m.html#c345">execute</a> <small>(-1924,4,-144)</small><br><a href="cmd_g0_m.html#c403">scoreboard</a> <small>(-1924,4,-125)</small><br><a href="cmd_g0_m.html#c404">scoreboard</a> <small>(-1924,4,-113)</small><br><a href="cmd_g0_m.html#c447">メインクロック</a> <small>(-1924,4,-111)</small><br><a href="cmd_g0_18.html#c455">メインクロック</a> <small>(-1920,4,-111)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~-4 ~ -200 ~-4 ~ -111 ~ ~ -200 filtered force minecraft:command_block 5 ###メインクロック</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~-4 ~ -200〜~-4 ~ -111を~ ~ -200へ写す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
