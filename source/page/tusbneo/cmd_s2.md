---
layout: tusbneo
title: "ジ・エンド：小さな仕掛け"
description: "ジ・エンド：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ジ・エンド：小さな仕掛け</div>

# ジ・エンド：小さな仕掛け

チェーン 12 本・コマンド 19 個。

<ul class="toc"><li><a href="#c1925">execute</a></li><li><a href="#c1924">summon・clone</a></li><li><a href="#c1927">execute</a></li><li><a href="#c1926">summon・clone</a></li><li><a href="#c1964">execute</a></li><li><a href="#c1963">summon・clone</a></li><li><a href="#c1948">空</a></li><li><a href="#c1928">fill</a></li><li><a href="#c1946">execute・playsound</a></li><li><a href="#c1947">「ようこそ地獄部屋へ！」</a></li><li><a href="#c1929">fill</a></li><li><a href="#c1962">fill</a></li></ul>

<h2 id="c1925">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-673, 63, 12)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s2.html#c1924">summon・clone</a> <small>(-673,65,12)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g36.html#c1969">「ワープクリスタル【エンド 植物庭園】が開通し」</a> <small>(118,37,2)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 118 37 2 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（118 37 2）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1924">summon・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-673, 65, 12)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s2.html#c1925">execute</a> <small>(-673,63,12)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon XPOrb ~ ~ ~ {Passengers:[{id:Arrow,xTile:118,yTile:37,zTile:2,life:1200s},{id:Arrow,xTile:107,yTile:49,zTile:-1,life:1200s},{id:Arrow,xTile:107,yTile:49,zTile:1,life:1200s}],Age:6000s}</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~ ~-1 ~ ~ ~-1 ~ ~ ~-1 ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>XPOrbを~ ~ ~に出す</li><li>~ ~-1 ~〜~ ~-1 ~を~ ~-1 ~へ写す</li></ol>

<h2 id="c1927">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1416, 111, 9)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s2.html#c1926">summon・clone</a> <small>(-1416,113,9)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g36.html#c1967">「〔ワープクリスタル【%1$s】が開通した！〕」</a> <small>(118,37,0)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 118 37 0 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（118 37 0）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1926">summon・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1416, 113, 9)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s2.html#c1927">execute</a> <small>(-1416,111,9)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon XPOrb ~ ~ ~ {Passengers:[{id:Arrow,xTile:0,yTile:0,zTile:0,life:1200s},{id:Arrow,xTile:118,yTile:37,zTile:0,life:1200s},{id:Arrow,xTile:-1186,yTile:69,zTile:8,life:1200s},{id:Arrow,xTile:-1184,yTile:69,zTile:8,life:1200s}],Age:6000s}</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~ ~-1 ~ ~ ~-1 ~ ~ ~-1 ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>XPOrbを~ ~ ~に出す</li><li>~ ~-1 ~〜~ ~-1 ~を~ ~-1 ~へ写す</li></ol>

<h2 id="c1964">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1155, 145, 12)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s2.html#c1963">summon・clone</a> <small>(-1155,147,12)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g36.html#c1968">「ワープクリスタル【エンド 大階段】が開通した」</a> <small>(118,37,1)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] 118 37 1 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（118 37 1）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c1963">summon・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1155, 147, 12)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s2.html#c1964">execute</a> <small>(-1155,145,12)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon XPOrb ~ ~ ~ {Passengers:[{id:Arrow,xTile:118,yTile:37,zTile:1,life:1200s},{id:Arrow,xTile:-702,yTile:66,zTile:26,life:1200s}],Age:6000s}</code></td></tr><tr><td>2</td><td></td><td><code>/clone ~ ~-1 ~ ~ ~-1 ~ ~ ~-1 ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>XPOrbを~ ~ ~に出す</li><li>~ ~-1 ~〜~ ~-1 ~を~ ~-1 ~へ写す</li></ol>

<h2 id="c1948">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1406, 154, 11)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1928">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1407, 157, 6)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -1408 156 9 -1407 157 9 minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-1408 156 9〜-1407 157 9をairで埋める</li></ol>

<h2 id="c1946">execute・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1406, 157, 7)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[r=8] ~ ~ ~ /fill -1408 156 9 -1407 157 9 minecraft:glass 10</code></td></tr><tr><td>2</td><td></td><td><code>/playsound minecraft:block.enderchest.close master @a[r=20]</code></td></tr><tr><td>3</td><td></td><td><code>/setblock -1388 206 9 minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径8m以内）の位置で：-1408 156 9〜-1407 157 9をglassで埋める</li><li>音 minecraft:block.enderchest.close を鳴らす</li><li>-1388 206 9にairを置く</li></ol>

<h2 id="c1947">「ようこそ地獄部屋へ！」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1406, 157, 11)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[r=8] ~ ~ ~ /title @a subtitle {&quot;text&quot;:&quot;\u5f15\u3063\u304b\u304b\u3063\u3066\u308b\u306e\u8349&quot;,&quot;color&quot;:&quot;black&quot;}</code></td></tr><tr><td>2</td><td></td><td><code>/title @a title {&quot;text&quot;:&quot;\u3088\u3046\u3053\u305d\u5730\u7344\u90e8\u5c4b\u3078\uff01&quot;,&quot;bold&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_red&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径8m以内）の位置で：プレイヤー全員に副題で「引っかかってるの草」<div class="mcpv"><span class="mc-black">引っかかってるの草</span></div></li><li>プレイヤー全員に大きく「ようこそ地獄部屋へ！」<div class="mcpv"><span class="mc-dark_red mc-bold mc-underlined">ようこそ地獄部屋へ！</span></div></li></ol>

<h2 id="c1929">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1407, 157, 12)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -1408 156 9 -1407 157 9 minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-1408 156 9〜-1407 157 9をairで埋める</li></ol>

<h2 id="c1962">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM1 (-1360, 158, 9)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -1408 156 9 -1407 157 9 minecraft:air 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-1408 156 9〜-1407 157 9をairで埋める</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
