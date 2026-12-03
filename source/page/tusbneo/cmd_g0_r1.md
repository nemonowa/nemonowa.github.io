---
layout: tusbneo
title: "交易島・システム区画 (スポーン)：その他の処理（Z -193〜-175）"
description: "交易島・システム区画 (スポーン)：その他の処理（Z -193〜-175）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 交易島・システム区画 (スポーン)：その他の処理（Z -193〜-175）</div>

# 交易島・システム区画 (スポーン)：その他の処理（Z -193〜-175）

チェーン 30 本・コマンド 284 個。

<ul class="toc"><li><a href="#c108">「練習モードへの移行が提案されています。 練習」</a></li><li><a href="#c193">scoreboard</a></li><li><a href="#c197">scoreboard</a></li><li><a href="#c185">scoreboard</a></li><li><a href="#c189">scoreboard</a></li><li><a href="#c192">scoreboard・time</a></li><li><a href="#c196">scoreboard</a></li><li><a href="#c184">scoreboard</a></li><li><a href="#c188">scoreboard</a></li><li><a href="#c191">scoreboard</a></li><li><a href="#c195">scoreboard</a></li><li><a href="#c183">scoreboard</a></li><li><a href="#c187">scoreboard</a></li><li><a href="#c190">scoreboard</a></li><li><a href="#c194">scoreboard</a></li><li><a href="#c182">scoreboard</a></li><li><a href="#c186">scoreboard</a></li><li><a href="#c257">scoreboard</a></li><li><a href="#c261">scoreboard</a></li><li><a href="#c40">summon</a></li><li><a href="#c97">summon</a></li><li><a href="#c98">summon</a></li><li><a href="#c107">観光モード提案時間経過</a></li><li><a href="#c111">ProjectileHit判定予約</a></li><li><a href="#c110">ProjectileHit判定予約</a></li><li><a href="#c106">ProjectileHitリセット予約</a></li><li><a href="#c114">execute</a></li><li><a href="#c117">execute</a></li><li><a href="#c126">「〔攻略率 : %1$s/%2$s (%3$s」</a></li><li><a href="#c124">時計島</a></li></ul>

<h2 id="c108">「練習モードへの移行が提案されています。 練習」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 9, -188)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>12個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_r1.html#c107">観光モード提案時間経過</a> <small>(-1920,10,-188)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code>/scoreboard players add #SSModeVoteTimer Global 1</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @a[tag=ShowVote] [{&quot;text&quot;:&quot;&quot;},{&quot;text&quot;:&quot;練習モードへの移行が提案されています。\n&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;gold&quot;},{&quot;text&quot;:&quot;練習モードに移行すると次のようになります。\n・プレイヤー名が緑色になり、クリアタイムが表示されない\n・死んでもアイテムをなくさない\n・死亡時に満腹度が回復する\n・空腹時のMP消費が5→3倍に軽減する\n・亜空間への挑戦権が無くなる\n&quot;},{&quot;text&quot;:&quot;一度移行すると、戻すことはできません！\n&quot;,&quot;color&quot;:&quot;red&quot;,&quot;bold&quot;:true},{&quot;text&quot;:&quot;クリックで&quot;},{&quot;text&quot;:&quot;提案を拒否する&quot;,&quot;underlined&quot;:true,&quot;color&quot;:&quot;yellow&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;run_command&quot;,&quot;value&quot;:&quot;/trigger DenySightSeeing set 1&quot;}}]</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/scoreboard players enable @a[tag=ShowVote] DenySightSeeing</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/scoreboard players tag @a[tag=ShowVote] remove ShowVote</code></td></tr><tr><td>5</td><td></td><td><code>/execute @a[score_DenySightSeeing_min=1,c=1] ~ ~ ~ /scoreboard players reset #SSModeVoteSec Global</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;練習モード移行の提案は否決されました。&quot;,&quot;color&quot;:&quot;yellow&quot;,&quot;bold&quot;:true}</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/scoreboard players reset @a[score_DenySightSeeing_min=1] DenySightSeeing</code></td></tr><tr><td>8</td><td>条件付き </td><td><code>/fill -1921 ~ ~ -1921 ~ ~ minecraft:lapis_block 0 replace minecraft:redstone_block 0 ###観光モード提案タイマー停止</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard players test #SSModeVoteTimer Global 20 *</code></td></tr><tr><td>10</td><td>条件付き </td><td><code>/scoreboard players set #SSModeVoteTimer Global 0</code></td></tr><tr><td>11</td><td>条件付き </td><td><code>/execute @a ~ ~ ~ /playsound block.comparator.click master @a[c=1] ~ ~ ~ 0.25 1.782 0</code></td></tr><tr><td>12</td><td>条件付き </td><td><code>/clone -1920 ~1 ~ -1920 ~1 ~ -1920 ~1 ~ filtered force minecraft:command_block 5 ###観光モード提案時間経過</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#SSModeVoteTimerの Global ＋＝ 1</li><li>プレイヤー全員（タグShowVote）に「練習モードへの移行が提案されています。
練習モードに移行すると次のようになります。
・プレイヤー名が緑色になり、クリアタイムが表示されない
・死んでもアイテムをなくさない
・死亡時に満腹度が回復する
・空腹時のMP消費が5→3倍に軽減する
」と表示<div class="mcpv"><span class="mc-gold mc-bold">練習モードへの移行が提案されています。<br></span>練習モードに移行すると次のようになります。<br>・プレイヤー名が緑色になり、クリアタイムが表示されない<br>・死んでもアイテムをなくさない<br>・死亡時に満腹度が回復する<br>・空腹時のMP消費が5→3倍に軽減する<br>・亜空間への挑戦権が無くなる<br><span class="mc-red mc-bold">一度移行すると、戻すことはできません！<br></span>クリックで<span class="mc-yellow mc-underlined">提案を拒否する</span></div></li><li><b>（前が成功した時だけ）</b>プレイヤー全員（タグShowVote）が /trigger DenySightSeeing を使えるようにする</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（タグShowVote）にタグ ShowVote を外す</li><li>プレイヤー全員（DenySightSeeing≥1、1体）の位置で：#SSModeVoteSecの Global を消す</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「練習モード移行の提案は否決されました。」と表示<div class="mcpv"><span class="mc-yellow mc-bold">練習モード移行の提案は否決されました。</span></div></li><li><b>（前が成功した時だけ）</b>プレイヤー全員（DenySightSeeing≥1）の DenySightSeeing を消す</li><li><b>（前が成功した時だけ）</b>-1921 ~ ~〜-1921 ~ ~をlapis_blockで埋める（redstone_blockだけ）</li><li>#SSModeVoteTimerの Global が 20〜* か調べる</li><li><b>（前が成功した時だけ）</b>#SSModeVoteTimerの Global ＝ 0</li><li><b>（前が成功した時だけ）</b>プレイヤー全員の位置で：音 block.comparator.click を鳴らす</li><li><b>（前が成功した時だけ）</b>-1920 ~1 ~〜-1920 ~1 ~を-1920 ~1 ~へ写す</li></ol>

<h2 id="c193">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -192)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>16個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add Const dummy</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #0 Const 0</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #-1 Const -1</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #2 Const 2</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #3 Const 3</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #5 Const 5</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #8 Const 8</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set #9 Const 9</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard players set #10 Const 10</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard players set #15 Const 15</code></td></tr><tr><td>11</td><td></td><td><code>/scoreboard players set #20 Const 20</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard players set #30 Const 30</code></td></tr><tr><td>13</td><td></td><td><code>/scoreboard players set #50 Const 50</code></td></tr><tr><td>14</td><td></td><td><code>/scoreboard players set #60 Const 60</code></td></tr><tr><td>15</td><td></td><td><code>/scoreboard players set #100 Const 100</code></td></tr><tr><td>16</td><td></td><td><code>/scoreboard players set #1000 Const 1000</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア Const（dummy）を作る</li><li>#0の Const ＝ 0</li><li>#-1の Const ＝ -1</li><li>#2の Const ＝ 2</li><li>#3の Const ＝ 3</li><li>#5の Const ＝ 5</li><li>#8の Const ＝ 8</li><li>#9の Const ＝ 9</li><li>#10の Const ＝ 10</li><li>#15の Const ＝ 15</li><li>#20の Const ＝ 20</li><li>#30の Const ＝ 30</li><li>#50の Const ＝ 50</li><li>#60の Const ＝ 60</li><li>#100の Const ＝ 100</li><li>#1000の Const ＝ 1000</li></ol>

<h2 id="c197">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -191)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>9個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #12000 Const 12000</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #18000 Const 18000</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #24000 Const 24000</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #ExpMul Const 7</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #ConquerMax Const 100</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #AddStuffSpan Const 4</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #MWCMultiplier Const 31743</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set #MWCBase Const 65536</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard players set #LegacyWeight Const 7</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#12000の Const ＝ 12000</li><li>#18000の Const ＝ 18000</li><li>#24000の Const ＝ 24000</li><li>#ExpMulの Const ＝ 7</li><li>#ConquerMaxの Const ＝ 100</li><li>#AddStuffSpanの Const ＝ 4</li><li>#MWCMultiplierの Const ＝ 31743</li><li>#MWCBaseの Const ＝ 65536</li><li>#LegacyWeightの Const ＝ 7</li></ol>

<h2 id="c185">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -190)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add Settings dummy 設定</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set Sightseeing Settings 0</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set ForceNight Settings 1</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set Debug Settings 0</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set Prayable Settings 0</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set MobGriefing Settings 0</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set Difficulty Settings 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア Settings（dummy）を作る</li><li>Sightseeingの Settings ＝ 0</li><li>ForceNightの Settings ＝ 1</li><li>Debugの Settings ＝ 0</li><li>Prayableの Settings ＝ 0</li><li>MobGriefingの Settings ＝ 0</li><li>Difficultyの Settings ＝ 0</li></ol>

<h2 id="c189">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -189)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>15個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add Global dummy</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #ConquerCount Global 0</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #ConquerPctInt Global 0</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #ConquerPctDec Global 0</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #ConqCntSkylands Global 0</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #ConqCntNether Global 0</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #ConqCntEnd Global 0</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set #ConqCntUnderworld Global 0</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard players set #ConqCntCloudia Global 0</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard players set #ConqCntMtTable Global 0</code></td></tr><tr><td>11</td><td></td><td><code>/scoreboard players set #ConqCntGLand Global 0</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard players set #ConqCntIce Global 0</code></td></tr><tr><td>13</td><td></td><td><code>/scoreboard players set #GameTime Global 0</code></td></tr><tr><td>14</td><td></td><td><code>/scoreboard players set #Random Global 0</code></td></tr><tr><td>15</td><td></td><td><code>/scoreboard players set #ProjectileUpdate Global 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア Global（dummy）を作る</li><li>#ConquerCountの Global ＝ 0</li><li>#ConquerPctIntの Global ＝ 0</li><li>#ConquerPctDecの Global ＝ 0</li><li>#ConqCntSkylandsの Global ＝ 0</li><li>#ConqCntNetherの Global ＝ 0</li><li>#ConqCntEndの Global ＝ 0</li><li>#ConqCntUnderworldの Global ＝ 0</li><li>#ConqCntCloudiaの Global ＝ 0</li><li>#ConqCntMtTableの Global ＝ 0</li><li>#ConqCntGLandの Global ＝ 0</li><li>#ConqCntIceの Global ＝ 0</li><li>#GameTimeの Global ＝ 0</li><li>#Randomの Global ＝ 0</li><li>#ProjectileUpdateの Global ＝ 0</li></ol>

<h2 id="c192">scoreboard・time</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -188)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>13個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #PastorMax Global 8</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #StartTime Global 0</code></td></tr><tr><td>3</td><td></td><td><code>/time query gametime</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #ConqTimeSec Global 0</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #EntityCount Global 0</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #BlockCount Global 0</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #SkillTargetCount Global 0</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set #NetherBossWaitCount Global 36</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard players set #ConqCntLib Global 0</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard players set #ConqCntSCW Global 0</code></td></tr><tr><td>11</td><td></td><td><code>/scoreboard players set #ConqCntDevil Global 0</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard players set #ConqCntVIP Global 0</code></td></tr><tr><td>13</td><td></td><td><code>/scoreboard players set #ConqCntWool Global 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#PastorMaxの Global ＝ 8</li><li>#StartTimeの Global ＝ 0</li><li>時刻をquery gametime</li><li>#ConqTimeSecの Global ＝ 0</li><li>#EntityCountの Global ＝ 0</li><li>#BlockCountの Global ＝ 0</li><li>#SkillTargetCountの Global ＝ 0</li><li>#NetherBossWaitCountの Global ＝ 36</li><li>#ConqCntLibの Global ＝ 0</li><li>#ConqCntSCWの Global ＝ 0</li><li>#ConqCntDevilの Global ＝ 0</li><li>#ConqCntVIPの Global ＝ 0</li><li>#ConqCntWoolの Global ＝ 0</li></ol>

<h2 id="c196">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -187)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>15個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add LeaveGame stat.leaveGame</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add HP dummy</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add HPChanging health HP変化フラグ</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add Food dummy</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add FoodChanging food 満腹度変化フラグ</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add Hunger dummy 空腹減少量</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard objectives add Armor armor アーマーポイント</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard objectives add HPMax dummy 最大HP</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard objectives add RefreshHPMax stat.useItem.minecraft.milk_bucket 最大HP更新フラグ</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard objectives add HealCount dummy HP回復量</code></td></tr><tr><td>11</td><td></td><td><code>/scoreboard objectives add EventRank dummy イベントランク</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard objectives add EventRank2 dummy イベントランク</code></td></tr><tr><td>13</td><td></td><td><code>/scoreboard objectives add TutorialRead dummy チュートリアル読んだフラグ</code></td></tr><tr><td>14</td><td></td><td><code>/scoreboard objectives add TutorialReading dummy チュートリアル読んでるフラグ</code></td></tr><tr><td>15</td><td></td><td><code>/scoreboard objectives add TorchDeath dummy 松明切れ死カウント</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア LeaveGame（stat.leaveGame）を作る</li><li>スコア HP（dummy）を作る</li><li>スコア HPChanging（health）を作る</li><li>スコア Food（dummy）を作る</li><li>スコア FoodChanging（food）を作る</li><li>スコア Hunger（dummy）を作る</li><li>スコア Armor（armor）を作る</li><li>スコア HPMax（dummy）を作る</li><li>スコア RefreshHPMax（stat.useItem.minecraft.milk_bucket）を作る</li><li>スコア HealCount（dummy）を作る</li><li>スコア EventRank（dummy）を作る</li><li>スコア EventRank2（dummy）を作る</li><li>スコア TutorialRead（dummy）を作る</li><li>スコア TutorialReading（dummy）を作る</li><li>スコア TorchDeath（dummy）を作る</li></ol>

<h2 id="c184">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -186)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add MP dummy MP</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add MPMax dummy 最大MP</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add MPMaxFlag dummy MP回復済フラグ</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add CoolTickSpan dummy クールティックスパン</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add CoolTickCounter stat.timeSinceDeath</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add MPIncrement dummy MP定期回復量</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard objectives add MPConsumption dummy MP消費量</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア MP（dummy）を作る</li><li>スコア MPMax（dummy）を作る</li><li>スコア MPMaxFlag（dummy）を作る</li><li>スコア CoolTickSpan（dummy）を作る</li><li>スコア CoolTickCounter（stat.timeSinceDeath）を作る</li><li>スコア MPIncrement（dummy）を作る</li><li>スコア MPConsumption（dummy）を作る</li></ol>

<h2 id="c188">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -185)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add Random dummy 乱数</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add RndMWC dummy lag1MWC乱数X</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add RndMWCCarry dummy lag1MWC乱数キャリー</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add USBDimension dummy 今居るエリア</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add AreaTitleFlag dummy エリア名表示フラグ</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add AreaChangeFlag dummy エリア変更フラグ</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア Random（dummy）を作る</li><li>スコア RndMWC（dummy）を作る</li><li>スコア RndMWCCarry（dummy）を作る</li><li>スコア USBDimension（dummy）を作る</li><li>スコア AreaTitleFlag（dummy）を作る</li><li>スコア AreaChangeFlag（dummy）を作る</li></ol>

<h2 id="c191">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -184)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>9個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add Job dummy 職業</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add SaveJob dummy 職業セーブスロット</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add LoadJob dummy 職業ロードスロット</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add TradedVillager stat.tradedWithVillager</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add PickupPaper stat.pickup.minecraft.paper</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add NextExp dummy 必要経験値</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard objectives add ExpToLevel dummy 次のレベルアップまでの経験値</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard objectives add GotExpFlag dummy 経験値取得フラグ</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard objectives add ExpMessageFlag dummy 経験値メッセージフラグ</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア Job（dummy）を作る</li><li>スコア SaveJob（dummy）を作る</li><li>スコア LoadJob（dummy）を作る</li><li>スコア TradedVillager（stat.tradedWithVillager）を作る</li><li>スコア PickupPaper（stat.pickup.minecraft.paper）を作る</li><li>スコア NextExp（dummy）を作る</li><li>スコア ExpToLevel（dummy）を作る</li><li>スコア GotExpFlag（dummy）を作る</li><li>スコア ExpMessageFlag（dummy）を作る</li></ol>

<h2 id="c195">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -183)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>13個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add Level dummy レベル</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add KnightLevel dummy 剣士レベル</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add KnightToLevel dummy 剣士残り必要経験値</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add NinjaLevel dummy 忍者レベル</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add NinjaToLevel dummy 忍者残り必要経験値</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add ArcherLevel dummy 狩人レベル</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard objectives add ArcherToLevel dummy 狩人残り必要経験値</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard objectives add WhiteMageLevel dummy 白魔導士レベル</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard objectives add WhiteMageToLevel dummy 白魔導士残り必要経験値</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard objectives add BlackMageLevel dummy 黒魔導士レベル</code></td></tr><tr><td>11</td><td></td><td><code>/scoreboard objectives add BlackMageToLevel dummy 黒魔導士残り必要経験値</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard objectives add SummonerLevel dummy 召喚士レベル</code></td></tr><tr><td>13</td><td></td><td><code>/scoreboard objectives add SummonerToLevel dummy 召喚士残り必要経験値</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア Level（dummy）を作る</li><li>スコア KnightLevel（dummy）を作る</li><li>スコア KnightToLevel（dummy）を作る</li><li>スコア NinjaLevel（dummy）を作る</li><li>スコア NinjaToLevel（dummy）を作る</li><li>スコア ArcherLevel（dummy）を作る</li><li>スコア ArcherToLevel（dummy）を作る</li><li>スコア WhiteMageLevel（dummy）を作る</li><li>スコア WhiteMageToLevel（dummy）を作る</li><li>スコア BlackMageLevel（dummy）を作る</li><li>スコア BlackMageToLevel（dummy）を作る</li><li>スコア SummonerLevel（dummy）を作る</li><li>スコア SummonerToLevel（dummy）を作る</li></ol>

<h2 id="c183">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -182)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>15個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add InstantSkillA dummy 即時スキルA</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add InstantCostA dummy 即時スキルAコスト</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add InstantChangeA trigger 即時スキルA変更フラグ</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add InstantSkillB dummy 即時スキルB</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add InstantCostB dummy 即時スキルBコスト</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add InstantChangeB trigger 即時スキルB変更フラグ</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard objectives add ModeSkillA dummy モードスキルA</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard objectives add ModeCostA dummy モードスキルAコスト</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard objectives add ModeChangeA trigger モードスキルA変更フラグ</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard objectives add ModeSkillB dummy モードスキルB</code></td></tr><tr><td>11</td><td></td><td><code>/scoreboard objectives add ModeCostB dummy モードスキルBコスト</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard objectives add ModeChangeB trigger モードスキルB変更フラグ</code></td></tr><tr><td>13</td><td></td><td><code>/scoreboard objectives add CurrentMode dummy 選択中のモードスキル</code></td></tr><tr><td>14</td><td></td><td><code>/scoreboard objectives add CurrentModeCost dummy 選択中モードスキルコスト</code></td></tr><tr><td>15</td><td></td><td><code>/scoreboard objectives add ModeState dummy モード状態</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア InstantSkillA（dummy）を作る</li><li>スコア InstantCostA（dummy）を作る</li><li>スコア InstantChangeA（trigger）を作る</li><li>スコア InstantSkillB（dummy）を作る</li><li>スコア InstantCostB（dummy）を作る</li><li>スコア InstantChangeB（trigger）を作る</li><li>スコア ModeSkillA（dummy）を作る</li><li>スコア ModeCostA（dummy）を作る</li><li>スコア ModeChangeA（trigger）を作る</li><li>スコア ModeSkillB（dummy）を作る</li><li>スコア ModeCostB（dummy）を作る</li><li>スコア ModeChangeB（trigger）を作る</li><li>スコア CurrentMode（dummy）を作る</li><li>スコア CurrentModeCost（dummy）を作る</li><li>スコア ModeState（dummy）を作る</li></ol>

<h2 id="c187">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -181)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard objectives add ActivatedSkill dummy 発動スキル</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard objectives add ChangeSkill dummy 変更先スキル</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard objectives add ChangeSkillCost dummy 変更先スキルコスト</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard objectives add ShowSkillSlot dummy 表示スキルスロット</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard objectives add ShowSkill dummy 表示スキル</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard objectives add MPCost dummy スキル消費MP</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>スコア ActivatedSkill（dummy）を作る</li><li>スコア ChangeSkill（dummy）を作る</li><li>スコア ChangeSkillCost（dummy）を作る</li><li>スコア ShowSkillSlot（dummy）を作る</li><li>スコア ShowSkill（dummy）を作る</li><li>スコア MPCost（dummy）を作る</li></ol>

<h2 id="c190">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -180)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #100 MPCost 20</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #101 MPCost 75</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #102 MPCost 15</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #103 MPCost 10</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #104 MPCost 10</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#100の MPCost ＝ 20</li><li>#101の MPCost ＝ 75</li><li>#102の MPCost ＝ 15</li><li>#103の MPCost ＝ 10</li><li>#104の MPCost ＝ 10</li></ol>

<h2 id="c194">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -179)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #120 MPCost 5</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #121 MPCost 10</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #122 MPCost 5</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #123 MPCost 10</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #124 MPCost 20</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #125 MPCost 100</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#120の MPCost ＝ 5</li><li>#121の MPCost ＝ 10</li><li>#122の MPCost ＝ 5</li><li>#123の MPCost ＝ 10</li><li>#124の MPCost ＝ 20</li><li>#125の MPCost ＝ 100</li></ol>

<h2 id="c182">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -178)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>9個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #200 MPCost 5</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #201 MPCost 10</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #202 MPCost 15</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #203 MPCost 50</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #204 MPCost 25</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #205 MPCost 10</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #206 MPCost 25</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set #207 MPCost 20</code></td></tr><tr><td>9</td><td></td><td><code>/scoreboard players set #208 MPCost 20</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#200の MPCost ＝ 5</li><li>#201の MPCost ＝ 10</li><li>#202の MPCost ＝ 15</li><li>#203の MPCost ＝ 50</li><li>#204の MPCost ＝ 25</li><li>#205の MPCost ＝ 10</li><li>#206の MPCost ＝ 25</li><li>#207の MPCost ＝ 20</li><li>#208の MPCost ＝ 20</li></ol>

<h2 id="c186">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -177)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #220 MPCost 2</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #221 MPCost 3</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #222 MPCost 3</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #223 MPCost 10</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #224 MPCost 100</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#220の MPCost ＝ 2</li><li>#221の MPCost ＝ 3</li><li>#222の MPCost ＝ 3</li><li>#223の MPCost ＝ 10</li><li>#224の MPCost ＝ 100</li></ol>

<h2 id="c257">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -176)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>8個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #300 MPCost 20</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #301 MPCost 25</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #302 MPCost 20</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #303 MPCost 5</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #304 MPCost 5</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #305 MPCost 80</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #306 MPCost 5</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set #307 MPCost 40</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#300の MPCost ＝ 20</li><li>#301の MPCost ＝ 25</li><li>#302の MPCost ＝ 20</li><li>#303の MPCost ＝ 5</li><li>#304の MPCost ＝ 5</li><li>#305の MPCost ＝ 80</li><li>#306の MPCost ＝ 5</li><li>#307の MPCost ＝ 40</li></ol>

<h2 id="c261">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1870, 4, -175)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>7個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set #320 MPCost 7</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players set #321 MPCost 15</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players set #322 MPCost 10</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players set #323 MPCost 5</code></td></tr><tr><td>5</td><td></td><td><code>/scoreboard players set #324 MPCost 5</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players set #325 MPCost 7</code></td></tr><tr><td>7</td><td></td><td><code>/scoreboard players set #326 MPCost 100</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#320の MPCost ＝ 7</li><li>#321の MPCost ＝ 15</li><li>#322の MPCost ＝ 10</li><li>#323の MPCost ＝ 5</li><li>#324の MPCost ＝ 5</li><li>#325の MPCost ＝ 7</li><li>#326の MPCost ＝ 100</li></ol>

<h2 id="c40">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1921, 6, -193)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon AreaEffectCloud ~1 ~ ~ {ReapplicantDelay:2147483647,Radius:0f,RadiusOnUse:0f,DurationOnUse:0f,Duration:2147483647,RadiusPerTick:0f,WaitTime:0,Age:0,Particle:take,CustomName:地下世界,CustomNameVisible:true}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>AreaEffectCloudを~1 ~ ~に出す</li></ol>

<h2 id="c97">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1921, 6, -192)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~1 ~ ~ {CustomName:&quot;CommonGM&quot;, CustomNameVisible:true, Invulnerable:true, Small:true, Invisible:true, DisabledSlots:31, Marker:true, NoGravity:true, NoBasePlate:true, UUIDMost:1l, UUIDLeast:1l, Tags:[SystemEntity]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~1 ~ ~に出す（名前「CommonGM」）</li></ol>

<h2 id="c98">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1921, 6, -190)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~1 ~ ~ {CustomName:&quot;&quot;, Invulnerable:true, Small:true, Invisible:true, DisabledSlots:31, Marker:true, NoGravity:true, NoBasePlate:true, Tags:[ViewPoint,SystemEntity]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~1 ~ ~に出す（名前「」）</li></ol>

<h2 id="c107">観光モード提案時間経過</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 10, -188)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>20個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_r1.html#c108">「練習モードへの移行が提案されています。 練習」</a> <small>(-1920,9,-188)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players remove #SSModeVoteSec Global 1</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players test #SSModeVoteSec Global 180 180</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;練習モード移行まであと３分&quot;}</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players test #SSModeVoteSec Global 60 60</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;練習モード移行まであと１分&quot;}</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players test #SSModeVoteSec Global 30 30</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;練習モード移行まであと30秒&quot;}</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players test #SSModeVoteSec Global 10 10</code></td></tr><tr><td>9</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;練習モード移行まであと10秒&quot;}</code></td></tr><tr><td>10</td><td></td><td><code>/scoreboard players test #SSModeVoteSec Global 1 5</code></td></tr><tr><td>11</td><td>条件付き </td><td><code>/tellraw @a {&quot;translate&quot;:&quot;観光モード移行まであと%1$s秒&quot;,&quot;with&quot;:[{&quot;score&quot;:{&quot;name&quot;:&quot;#SSModeVoteSec&quot;,&quot;objective&quot;:&quot;Global&quot;}}]}</code></td></tr><tr><td>12</td><td></td><td><code>/scoreboard players test #SSModeVoteSec Global * 0</code></td></tr><tr><td>13</td><td>条件付き </td><td><code>/fill -1921 ~-1 ~ -1921 ~-1 ~ minecraft:lapis_block 0 replace minecraft:redstone_block 0 ###観光モード提案タイマー停止</code></td></tr><tr><td>14</td><td>条件付き </td><td><code>/scoreboard players test #SSModeVoteSec Global 0 0</code></td></tr><tr><td>15</td><td>条件付き </td><td><code>/tellraw @a {&quot;text&quot;:&quot;練習モードに移行しました。&quot;,&quot;color&quot;:&quot;green&quot;,&quot;bold&quot;:true}</code></td></tr><tr><td>16</td><td>条件付き </td><td><code>/scoreboard teams option FriendlyTeam color green</code></td></tr><tr><td>17</td><td>条件付き </td><td><code>/gamerule keepInventory true</code></td></tr><tr><td>18</td><td>条件付き </td><td><code>/execute @a ~ ~ ~ /playsound entity.firework.twinkle master @a[c=1] ~ ~ ~ 1 1.19 0</code></td></tr><tr><td>19</td><td>条件付き </td><td><code>/scoreboard players set Sightseeing Settings 1</code></td></tr><tr><td>20</td><td>条件付き </td><td><code>/blockdata -1902 4 -177 {Command:/scoreboard players operation @a[tag=CostPenalty] MPConsumption *= #3 Const}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#SSModeVoteSecの Global −＝ 1</li><li>#SSModeVoteSecの Global が 180〜180 か調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「練習モード移行まであと３分」と表示<div class="mcpv">練習モード移行まであと３分</div></li><li>#SSModeVoteSecの Global が 60〜60 か調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「練習モード移行まであと１分」と表示<div class="mcpv">練習モード移行まであと１分</div></li><li>#SSModeVoteSecの Global が 30〜30 か調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「練習モード移行まであと30秒」と表示<div class="mcpv">練習モード移行まであと30秒</div></li><li>#SSModeVoteSecの Global が 10〜10 か調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「練習モード移行まであと10秒」と表示<div class="mcpv">練習モード移行まであと10秒</div></li><li>#SSModeVoteSecの Global が 1〜5 か調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「〔観光モード移行まであと%1$s秒〕」と表示<div class="mcpv">〔観光モード移行まであと%1$s秒〕</div></li><li>#SSModeVoteSecの Global が *〜0 か調べる</li><li><b>（前が成功した時だけ）</b>-1921 ~-1 ~〜-1921 ~-1 ~をlapis_blockで埋める（redstone_blockだけ）</li><li><b>（前が成功した時だけ）</b>#SSModeVoteSecの Global が 0〜0 か調べる</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「練習モードに移行しました。」と表示<div class="mcpv"><span class="mc-green mc-bold">練習モードに移行しました。</span></div></li><li><b>（前が成功した時だけ）</b>チーム操作：option FriendlyTeam color</li><li><b>（前が成功した時だけ）</b>ゲームルール keepInventory を true に</li><li><b>（前が成功した時だけ）</b>プレイヤー全員の位置で：音 entity.firework.twinkle を鳴らす</li><li><b>（前が成功した時だけ）</b>Sightseeingの Settings ＝ 1</li><li><b>（前が成功した時だけ）</b>-1902 4 -177のブロックのデータを {Command:/scoreboard players operation @a[tag=CostPenalty] M にする</li></ol>

<h2 id="c111">ProjectileHit判定予約</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 10, -186)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>13個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_r1.html#c110">ProjectileHit判定予約</a> <small>(-1920,12,-186)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_r1.html#c106">ProjectileHitリセット予約</a> <small>(-1920,14,-186)</small><br><a href="cmd_g0_13.html#c355">ストップ</a> <small>(-1920,16,-141)</small><br><a href="cmd_g0_13.html#c356">手裏剣クロック</a> <small>(-1920,11,-143)</small><br><a href="cmd_g0_13.html#c361">ストップ</a> <small>(-1920,16,-140)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @e[tag=NearProjectile] add ProjectileHit {HurtTime:10s}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone ~-1 ~4 ~ ~-1 ~4 ~ ~-1 ~4 ~ filtered force minecraft:command_block 5 ###ProjectileHitリセット予約</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/fill ~2 ~1 ~ ~10 ~1 ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players tag @e[tag=NearProjectile] remove NearProjectile</code></td></tr><tr><td>5</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=1220,score_PotentialSkill=1229,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1918 9 -143 /fill ~ ~ ~ ~4 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #真空斬りHIT処理</code></td></tr><tr><td>6</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=2200,score_PotentialSkill=2209,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1919 12 -143 /fill ~ ~ ~ ~13 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #手裏剣HIT処理</code></td></tr><tr><td>7</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=2230,score_PotentialSkill=2239,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1918 15 -143 /fill ~ ~ ~ ~5 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #居縮HIT処理</code></td></tr><tr><td>8</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=3210,score_PotentialSkill=3219,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1918 14 -141 /fill ~ ~ ~ ~6 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #チェインアローHIT処理</code></td></tr><tr><td>9</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=3230,score_PotentialSkill=3239,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1919 17 -141 /fill ~ ~ ~ ~6 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #ブラストショットHIT処理</code></td></tr><tr><td>10</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=3240,score_PotentialSkill=3249,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1918 14 -140 /fill ~ ~ ~ ~4 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #バードストライクHIT処理</code></td></tr><tr><td>11</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=3260,score_PotentialSkill=3269,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1918 17 -140 /fill ~ ~ ~ ~7 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #フェイタルショットHIT処理</code></td></tr><tr><td>12</td><td></td><td><code>/execute @e[tag=ProjectileHit,score_PotentialSkill_min=4210,score_PotentialSkill=4219,c=1] ~ ~ ~ /execute 0-0-1-0-1 -1918 9 -138 /fill ~ ~ ~ ~5 ~ ~ minecraft:redstone_block 0 replace minecraft:lapis_block 0 #ディアHIT処理</code></td></tr><tr><td>13</td><td></td><td><code>/fill ~-8 ~1 ~ ~ ~1 ~ minecraft:lapis_block 0 replace minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグNearProjectile）（{HurtTime:10s}に合う物）にタグ ProjectileHit を付ける</li><li><b>（前が成功した時だけ）</b>~-1 ~4 ~〜~-1 ~4 ~を~-1 ~4 ~へ写す</li><li><b>（前が成功した時だけ）</b>~2 ~1 ~〜~10 ~1 ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（タグNearProjectile）にタグ NearProjectile を外す</li><li>エンティティ（PotentialSkill 1220〜1229、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1918 9 -143）で：~ ~ ~〜~4 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 2200〜2209、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1919 12 -143）で：~ ~ ~〜~13 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 2230〜2239、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1918 15 -143）で：~ ~ ~〜~5 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 3210〜3219、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1918 14 -141）で：~ ~ ~〜~6 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 3230〜3239、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1919 17 -141）で：~ ~ ~〜~6 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 3240〜3249、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1918 14 -140）で：~ ~ ~〜~4 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 3260〜3269、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1918 17 -140）で：~ ~ ~〜~7 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>エンティティ（PotentialSkill 4210〜4219、タグProjectileHit、1体）の位置で：固定エンティティ（0-0-1-0-1）の位置（-1918 9 -138）で：~ ~ ~〜~5 ~ ~をredstone_blockで埋める（lapis_blockだけ）</li><li>~-8 ~1 ~〜~ ~1 ~をlapis_blockで埋める（redstone_blockだけ）</li></ol>

<h2 id="c110">ProjectileHit判定予約</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 12, -186)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>5個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_r1.html#c110">ProjectileHit判定予約</a> <small>(-1920,12,-186)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_r1.html#c110">ProjectileHit判定予約</a> <small>(-1920,12,-186)</small><br><a href="cmd_g0_r1.html#c111">ProjectileHit判定予約</a> <small>(-1920,10,-186)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @e[tag=Projectile] ~ ~ ~ /scoreboard players tag @e[r=5,tag=Enemy] add NearProjectile</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/clone ~-1 ~-2 ~ ~-1 ~-2 ~ ~-1 ~-2 ~ filtered force minecraft:command_block 5 ###ProjectileHit判定予約</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/scoreboard players set #ProjectileUpdate Global 1</code></td></tr><tr><td>4</td><td></td><td><code>/scoreboard players test #EntityCount Global 1 *</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/clone -1920 ~ ~ -1920 ~ ~ -1920 ~ ~ filtered force minecraft:command_block 5 ###リピート</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグProjectile）の位置で：エンティティ（半径5m以内、タグEnemy）にタグ NearProjectile を付ける</li><li><b>（前が成功した時だけ）</b>~-1 ~-2 ~〜~-1 ~-2 ~を~-1 ~-2 ~へ写す</li><li><b>（前が成功した時だけ）</b>#ProjectileUpdateの Global ＝ 1</li><li>#EntityCountの Global が 1〜* か調べる</li><li><b>（前が成功した時だけ）</b>-1920 ~ ~〜-1920 ~ ~を-1920 ~ ~へ写す</li></ol>

<h2 id="c106">ProjectileHitリセット予約</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 14, -186)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_r1.html#c111">ProjectileHit判定予約</a> <small>(-1920,10,-186)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @e[tag=ProjectileHit] remove ProjectileHit</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>エンティティ（タグProjectileHit）にタグ ProjectileHit を外す</li></ol>

<h2 id="c114">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1912, 14, -182)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/execute @a[tag=Legacy] ~ ~ ~ /playsound entity.witch.drink master @a[r=16] ~ ~ ~ 1 2</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（タグLegacy）の位置で：音 entity.witch.drink を鳴らす</li></ol>

<h2 id="c117">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1911, 14, -180)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/execute @a[tag=Legacy] ~ ~ ~ /particle wake ~ ~1.52 ~ 0.1 0.1 0.1 0.1 90 force</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（タグLegacy）の位置で：粒子 wake</li></ol>

<h2 id="c126">「〔攻略率 : %1$s/%2$s (%3$s」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 17, -191)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>44個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players tag @a[score_UseEnderEye_min=1,c=1] add Conquer</code></td></tr><tr><td>2</td><td></td><td><code>/scoreboard players reset @a[tag=Conquer] UseEnderEye</code></td></tr><tr><td>3</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension=-1] ~ ~ ~ /scoreboard players add #ConqCntNether Global 1</code></td></tr><tr><td>4</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=100] ~ ~ ~ /scoreboard players add #ConqCntEnd Global 1</code></td></tr><tr><td>5</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=0,score_USBDimension=0] ~ ~ ~ /scoreboard players add #ConqCntSkylands Global 1</code></td></tr><tr><td>6</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=1,score_USBDimension=1] ~ ~ ~ /scoreboard players add #ConqCntUnderworld Global 1</code></td></tr><tr><td>7</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=10,score_USBDimension=10] ~ ~ ~ /scoreboard players add #ConqCntCloudia Global 1</code></td></tr><tr><td>8</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=11,score_USBDimension=11] ~ ~ ~ /scoreboard players add #ConqCntMtTable Global 1</code></td></tr><tr><td>9</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=12,score_USBDimension=12] ~ ~ ~ /scoreboard players add #ConqCntGLand Global 1</code></td></tr><tr><td>10</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=13,score_USBDimension=13] ~ ~ ~ /scoreboard players add #ConqCntIce Global 1</code></td></tr><tr><td>11</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=4,score_USBDimension=4] ~ ~ ~ /scoreboard players add #ConqCntDevil Global 1</code></td></tr><tr><td>12</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=15,score_USBDimension=15] ~ ~ ~ /scoreboard players add #ConqCntLib Global 1</code></td></tr><tr><td>13</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=18,score_USBDimension=18] ~ ~ ~ /scoreboard players add #ConqCntSCW Global 1</code></td></tr><tr><td>14</td><td></td><td><code>/execute @a[tag=Conquer,score_USBDimension_min=8,score_USBDimension=8] ~ ~ ~ /scoreboard players add #ConqCntWool Global 1</code></td></tr><tr><td>15</td><td></td><td><code>/scoreboard players add #ConquerCount Global 1</code></td></tr><tr><td>16</td><td></td><td><code>/scoreboard players operation #ConquerPctInt Global = #ConquerCount Global</code></td></tr><tr><td>17</td><td></td><td><code>/scoreboard players operation #ConquerPctInt Global *= #1000 Const</code></td></tr><tr><td>18</td><td></td><td><code>/scoreboard players operation #ConquerPctInt Global /= #ConquerMax Const</code></td></tr><tr><td>19</td><td></td><td><code>/scoreboard players operation #ConquerPctDec Global = #ConquerPctInt Global</code></td></tr><tr><td>20</td><td></td><td><code>/scoreboard players operation #ConquerPctInt Global /= #10 Const</code></td></tr><tr><td>21</td><td></td><td><code>/scoreboard players operation #ConquerPctDec Global %= #10 Const</code></td></tr><tr><td>22</td><td></td><td><code>/scoreboard players operation #ConquerCountResidue Global = #ConquerCount Global</code></td></tr><tr><td>23</td><td></td><td><code>/scoreboard players operation #ConquerCountResidue Global %= #AddStuffSpan Const</code></td></tr><tr><td>24</td><td></td><td><code>/execute @a ~ ~ ~ /playsound entity.enderdragon.death master @a[c=1] ~ ~ ~ 0.3 2 0.3</code></td></tr><tr><td>25</td><td></td><td><code>/execute @a ~ ~ ~ /particle happyVillager ~ ~ ~ 1 1 1 0 30 normal</code></td></tr><tr><td>26</td><td></td><td><code>/execute @a ~ ~ ~ /particle instantSpell ~ ~1 ~ 1 1 1 0.1 90 normal</code></td></tr><tr><td>27</td><td></td><td><code>/execute @a ~ ~1 ~ /summon FireworksRocketEntity ~ ~ ~ {LifeTime:10,FireworksItem:{id:minecraft:fireworks,Count:1b,tag:{Fireworks:{Explosions:[{Type:1b,Flicker:true,Trail:true,Colors:[16774552],FadeColors:[16777215]},{Type:0b,Flicker:false,Trail:false,Colors:[65407,16777215,16777215],FadeColors:[16777215]}]}}}}</code></td></tr><tr><td>28</td><td></td><td><code>/title @a times 5 150 20</code></td></tr><tr><td>29</td><td></td><td><code>/title @a subtitle {&quot;translate&quot;:&quot;攻略率 : %1$s/%2$s (%3$s.%4$s%%)&quot;,&quot;italic&quot;:true,&quot;color&quot;:&quot;white&quot;,&quot;with&quot;:[{&quot;score&quot;:{&quot;name&quot;:&quot;#ConquerCount&quot;,&quot;objective&quot;:&quot;Global&quot;},&quot;bold&quot;:true,&quot;italic&quot;:false},{&quot;score&quot;:{&quot;name&quot;:&quot;#ConquerMax&quot;,&quot;objective&quot;:&quot;Const&quot;}},{&quot;score&quot;:{&quot;name&quot;:&quot;#ConquerPctInt&quot;,&quot;objective&quot;:&quot;Global&quot;}},{&quot;score&quot;:{&quot;name&quot;:&quot;#ConquerPctDec&quot;,&quot;objective&quot;:&quot;Global&quot;}}]}</code></td></tr><tr><td>30</td><td></td><td><code>/title @a title {&quot;text&quot;:&quot;島を攻略した！&quot;,&quot;color&quot;:&quot;gold&quot;,&quot;bold&quot;:true}</code></td></tr><tr><td>31</td><td></td><td><code>/effect @a minecraft:instant_health 1 6 true</code></td></tr><tr><td>32</td><td></td><td><code>/effect @a minecraft:saturation 1 19 true</code></td></tr><tr><td>33</td><td></td><td><code>/scoreboard players test Sightseeing Settings * 0</code></td></tr><tr><td>34</td><td>条件付き </td><td><code>/time query gametime</code></td></tr><tr><td>35</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeSec Global -= #StartTime Global</code></td></tr><tr><td>36</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeSec Global /= #20 Const</code></td></tr><tr><td>37</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeMin Global = #ConqTimeSec Global</code></td></tr><tr><td>38</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeSec Global %= #60 Const</code></td></tr><tr><td>39</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeMin Global /= #60 Const</code></td></tr><tr><td>40</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeHour Global = #ConqTimeMin Global</code></td></tr><tr><td>41</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeMin Global %= #60 Const</code></td></tr><tr><td>42</td><td>条件付き </td><td><code>/scoreboard players operation #ConqTimeHour Global /= #60 Const</code></td></tr><tr><td>43</td><td>条件付き </td><td><code>/tellraw @a {&quot;translate&quot;:&quot;攻略タイム : %1$s&quot;,&quot;italic&quot;:true,&quot;bold&quot;:true,&quot;color&quot;:&quot;white&quot;,&quot;with&quot;:[{&quot;translate&quot;:&quot;%1$s時間%2$s分%3$s秒&quot;,&quot;italic&quot;:&quot;false&quot;,&quot;with&quot;:[{&quot;score&quot;:{&quot;name&quot;:&quot;#ConqTimeHour&quot;,&quot;objective&quot;:&quot;Global&quot;}},{&quot;score&quot;:{&quot;name&quot;:&quot;#ConqTimeMin&quot;,&quot;objective&quot;:&quot;Global&quot;}},{&quot;score&quot;:{&quot;name&quot;:&quot;#ConqTimeSec&quot;,&quot;objective&quot;:&quot;Global&quot;}}]}]}</code></td></tr><tr><td>44</td><td></td><td><code>/scoreboard players tag @a[tag=Conquer] remove Conquer</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（UseEnderEye≥1、1体）にタグ Conquer を付ける</li><li>プレイヤー全員（タグConquer）の UseEnderEye を消す</li><li>プレイヤー全員（USBDimension≤-1、タグConquer）の位置で：#ConqCntNetherの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension≥100、タグConquer）の位置で：#ConqCntEndの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=0、タグConquer）の位置で：#ConqCntSkylandsの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=1、タグConquer）の位置で：#ConqCntUnderworldの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=10、タグConquer）の位置で：#ConqCntCloudiaの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=11、タグConquer）の位置で：#ConqCntMtTableの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=12、タグConquer）の位置で：#ConqCntGLandの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=13、タグConquer）の位置で：#ConqCntIceの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=4、タグConquer）の位置で：#ConqCntDevilの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=15、タグConquer）の位置で：#ConqCntLibの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=18、タグConquer）の位置で：#ConqCntSCWの Global ＋＝ 1</li><li>プレイヤー全員（USBDimension=8、タグConquer）の位置で：#ConqCntWoolの Global ＋＝ 1</li><li>#ConquerCountの Global ＋＝ 1</li><li>#ConquerPctIntの Global ＝ #ConquerCountの Global</li><li>#ConquerPctIntの Global ×＝ #1000の Const</li><li>#ConquerPctIntの Global ÷＝ #ConquerMaxの Const</li><li>#ConquerPctDecの Global ＝ #ConquerPctIntの Global</li><li>#ConquerPctIntの Global ÷＝ #10の Const</li><li>#ConquerPctDecの Global mod＝ #10の Const</li><li>#ConquerCountResidueの Global ＝ #ConquerCountの Global</li><li>#ConquerCountResidueの Global mod＝ #AddStuffSpanの Const</li><li>プレイヤー全員の位置で：音 entity.enderdragon.death を鳴らす</li><li>プレイヤー全員の位置で：粒子 happyVillager</li><li>プレイヤー全員の位置で：粒子 instantSpell</li><li>プレイヤー全員の位置（~ ~1 ~）で：FireworksRocketEntityを~ ~ ~に出す</li><li>プレイヤー全員に副題で「〔攻略率 : %1$s/%2$s (%3$s.%4$s%%)〕」<div class="mcpv"><span class="mc-white mc-italic">〔攻略率 : %1$s/%2$s (%3$s.%4$s%%)〕</span></div></li><li>プレイヤー全員に大きく「島を攻略した！」<div class="mcpv"><span class="mc-gold mc-bold">島を攻略した！</span></div></li><li>プレイヤー全員にinstant_health（1秒・強さ7）</li><li>プレイヤー全員にsaturation（1秒・強さ20）</li><li>Sightseeingの Settings が *〜0 か調べる</li><li><b>（前が成功した時だけ）</b>時刻をquery gametime</li><li><b>（前が成功した時だけ）</b>#ConqTimeSecの Global −＝ #StartTimeの Global</li><li><b>（前が成功した時だけ）</b>#ConqTimeSecの Global ÷＝ #20の Const</li><li><b>（前が成功した時だけ）</b>#ConqTimeMinの Global ＝ #ConqTimeSecの Global</li><li><b>（前が成功した時だけ）</b>#ConqTimeSecの Global mod＝ #60の Const</li><li><b>（前が成功した時だけ）</b>#ConqTimeMinの Global ÷＝ #60の Const</li><li><b>（前が成功した時だけ）</b>#ConqTimeHourの Global ＝ #ConqTimeMinの Global</li><li><b>（前が成功した時だけ）</b>#ConqTimeMinの Global mod＝ #60の Const</li><li><b>（前が成功した時だけ）</b>#ConqTimeHourの Global ÷＝ #60の Const</li><li><b>（前が成功した時だけ）</b>プレイヤー全員に「〔攻略タイム : %1$s〕」と表示<div class="mcpv"><span class="mc-white mc-bold mc-italic">〔攻略タイム : %1$s〕</span></div></li><li>プレイヤー全員（タグConquer）にタグ Conquer を外す</li></ol>

### 計算式

<div class="fx">Global = ((#ConqTimeMin mod #60) ÷ #60)</div>

<h2 id="c124">時計島</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 18, -191)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>13個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c520">時計島</a> <small>(-1920,4,-96)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players test #ConquerCountResidue Global 0 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/entitydata @r[-1899,3,-82,dx=20,dy=2,dz=2,type=Villager,tag=!ShopStaff,c=1] {NoAI:false,Silent:false,Tags:[ShopStaff,TypeChecked]}</code></td></tr><tr><td>3</td><td></td><td><code>/scoreboard players test Prayable Settings * 0</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/testforblock -70 15 32 minecraft:end_portal_frame 4</code></td></tr><tr><td>5</td><td>条件付き </td><td><code>/scoreboard players set Prayable Settings 1</code></td></tr><tr><td>6</td><td></td><td><code>/scoreboard players test ForceNight Settings * 0</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/execute 0-0-1-0-1 -1920 4 -96 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block 5 ###時計島</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players test ForceNight Settings 1 *</code></td></tr><tr><td>9</td><td>条件付き </td><td><code>/testforblock 3 77 87 minecraft:end_portal_frame 4</code></td></tr><tr><td>10</td><td>条件付き </td><td><code>/time set day</code></td></tr><tr><td>11</td><td>条件付き </td><td><code>/gamerule doDaylightCycle true</code></td></tr><tr><td>12</td><td>条件付き </td><td><code>/scoreboard players remove #PastorMax Global 2</code></td></tr><tr><td>13</td><td>条件付き </td><td><code>/scoreboard players set ForceNight Settings 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>#ConquerCountResidueの Global が 0〜0 か調べる</li><li><b>（前が成功した時だけ）</b>ランダムなプレイヤー（Villager、タグShopStaffなし、1体、範囲内）のデータを書き換える</li><li>Prayableの Settings が *〜0 か調べる</li><li><b>（前が成功した時だけ）</b>-70 15 32がend_portal_frameか調べる</li><li><b>（前が成功した時だけ）</b>Prayableの Settings ＝ 1</li><li>ForceNightの Settings が *〜0 か調べる</li><li><b>（前が成功した時だけ）</b>固定エンティティ（0-0-1-0-1）の位置（-1920 4 -96）で：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li><li>ForceNightの Settings が 1〜* か調べる</li><li><b>（前が成功した時だけ）</b>3 77 87がend_portal_frameか調べる</li><li><b>（前が成功した時だけ）</b>時刻をset day</li><li><b>（前が成功した時だけ）</b>ゲームルール doDaylightCycle を true に</li><li><b>（前が成功した時だけ）</b>#PastorMaxの Global −＝ 2</li><li><b>（前が成功した時だけ）</b>ForceNightの Settings ＝ 0</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
