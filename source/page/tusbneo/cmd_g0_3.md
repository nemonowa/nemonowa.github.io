---
layout: tusbneo
title: "交易島・システム区画 (スポーン)：毎tick実行するコマンド群4（ベッド処理）"
description: "交易島・システム区画 (スポーン)：毎tick実行するコマンド群4（ベッド処理）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 交易島・システム区画 (スポーン)：毎tick実行するコマンド群4（ベッド処理）</div>

# 交易島・システム区画 (スポーン)：毎tick実行するコマンド群4（ベッド処理）

チェーン 1 本・コマンド 8 個。

<ul class="toc"><li><a href="#c147">ベッド処理</a></li></ul>

<h2 id="c147">ベッド処理</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 8, -189)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>8個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g0_m.html#c99">ベッド処理</a> <small>(-1924,4,-189)</small><br><a href="cmd_g0_2.html#c148">ベッド処理</a> <small>(-1920,4,-189)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/effect @a[m=adventure,score_SleepInBed_min=1] minecraft:instant_damage 1 0 true</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/tellraw @a[m=adventure,score_SleepInBed_min=1] {&quot;text&quot;:&quot;痛っ！ここで寝るのは危ないようだ。&quot;,&quot;color&quot;:&quot;yellow&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/effect @a[m=survival,score_SleepInBed_min=1] minecraft:instant_health 1 6 true</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/tellraw @a[m=survival,score_SleepInBed_min=1] {&quot;text&quot;:&quot;( ˘ω˘ ) ｽﾔｧ…疲れが取れていく…&quot;,&quot;color&quot;:&quot;aqua&quot;}</code></td></tr><tr><td>5</td><td></td><td><code>/tp @a[score_SleepInBed_min=1,score_USBDimension_min=0,score_USBDimension=0,score_EventRank_min=30,score_EventRank=69] 2070 235 -2080</code></td></tr><tr><td>6</td><td>条件付き </td><td><code>/execute @a[score_SleepInBed_min=1,score_USBDimension_min=0,score_USBDimension=0,score_EventRank_min=30,score_EventRank=69] ~ ~ ~ /me おぞましい夢を見ていた気がする。</code></td></tr><tr><td>7</td><td>条件付き </td><td><code>/execute @a[score_SleepInBed_min=1,score_USBDimension_min=0,score_USBDimension=0,score_EventRank_min=30,score_EventRank=69] ~ ~ ~ /scoreboard players set @a EventRank 78</code></td></tr><tr><td>8</td><td></td><td><code>/scoreboard players set @a[score_SleepInBed_min=1] SleepInBed 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（SleepInBed≥1、モードadventure）にinstant_damage（1秒・強さ1）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（SleepInBed≥1、モードadventure）に「痛っ！ここで寝るのは危ないようだ。」と表示<div class="mcpv"><span class="mc-yellow">痛っ！ここで寝るのは危ないようだ。</span></div></li><li>プレイヤー全員（SleepInBed≥1、モードsurvival）にinstant_health（1秒・強さ7）</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（SleepInBed≥1、モードsurvival）に「( ˘ω˘ ) ｽﾔｧ…疲れが取れていく…」と表示<div class="mcpv"><span class="mc-aqua">( ˘ω˘ ) ｽﾔｧ…疲れが取れていく…</span></div></li><li>プレイヤー全員（SleepInBed≥1、USBDimension=0、EventRank 30〜69）を2070 235 -2080へ移動</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（SleepInBed≥1、USBDimension=0、EventRank 30〜69）の位置で：me おぞましい夢を見ていた気がする。</li><li><b>（前が成功した時だけ）</b>プレイヤー全員（SleepInBed≥1、USBDimension=0、EventRank 30〜69）の位置で：プレイヤー全員の EventRank ＝ 78</li><li>プレイヤー全員（SleepInBed≥1）の SleepInBed ＝ 0</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
