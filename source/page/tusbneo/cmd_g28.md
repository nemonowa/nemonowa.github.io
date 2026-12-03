---
layout: tusbneo
title: "亜空間・VIP (Apocalypsis)：装置29（空）"
description: "亜空間・VIP (Apocalypsis)：装置29（空）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 亜空間・VIP (Apocalypsis)：装置29（空）</div>

# 亜空間・VIP (Apocalypsis)：装置29（空）

チェーン 9 本・コマンド 23 個。

<ul class="toc"><li><a href="#c1517">「= Black Space =」</a></li><li><a href="#c1510">「エンダーチェスト内を含む、アイテム持ち込み禁」</a></li><li><a href="#c1514">空</a></li><li><a href="#c1515">tp</a></li><li><a href="#c1511">空</a></li><li><a href="#c1509">空</a></li><li><a href="#c1513">空</a></li><li><a href="#c1512">空</a></li><li><a href="#c1516">空</a></li></ul>

<h2 id="c1517">「= Black Space =」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2792, 2, -229)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound entity.zombie_villager.converted master @p[r=10] ~ ~ ~ 1.0 1.2</code></td></tr><tr><td>2</td><td></td><td><code>/title @p[r=10] subtitle [&quot;&quot;,{&quot;text&quot;:&quot;=&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;black&quot;},{&quot;text&quot;:&quot; Black&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_gray&quot;},{&quot;text&quot;:&quot; Space&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;gray&quot;},{&quot;text&quot;:&quot; =&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;black&quot;}]</code></td></tr><tr><td>3</td><td></td><td><code></code></td></tr><tr><td>4</td><td></td><td><code></code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 entity.zombie_villager.converted を鳴らす</li><li>最寄りのプレイヤー（半径10m以内）に副題で「= Black Space =」<div class="mcpv"><span class="mc-black mc-bold">=</span><span class="mc-dark_gray mc-bold"> Black</span><span class="mc-gray mc-bold"> Space</span><span class="mc-black mc-bold"> =</span></div></li></ol>

<h2 id="c1510">「エンダーチェスト内を含む、アイテム持ち込み禁」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2794, 5, -231)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @a[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] remove busata</code></td></tr><tr><td>2</td><td></td><td><code>/execute @a[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {Inventory:[{}]}</code></td></tr><tr><td>3</td><td></td><td><code>/execute @a[r=10] ~ ~ ~ /scoreboard players tag @a[r=1] add busata {EnderItems:[{}]}</code></td></tr><tr><td>4</td><td></td><td><code>/execute @a[r=10] ~ ~ ~ /tellraw @a[tag=busata,r=3] {&quot;text&quot;:&quot;エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;red&quot;}</code></td></tr><tr><td>5</td><td></td><td><code>/execute @a[r=10] ~ ~ ~ /tp @a[tag=!busata,r=3] 2795 5 -242 45 -33</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径10m以内）の位置で：プレイヤー全員（半径1m以内）にタグ busata を外す</li><li>プレイヤー全員（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{Inventory:[{}]}に合う物）にタグ busata を付ける</li><li>プレイヤー全員（半径10m以内）の位置で：プレイヤー全員（半径1m以内）（{EnderItems:[{}]}に合う物）にタグ busata を付ける</li><li>プレイヤー全員（半径10m以内）の位置で：プレイヤー全員（タグbusata、半径3m以内）に「エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！」と表示<div class="mcpv"><span class="mc-red mc-bold">エンダーチェスト内を含む、アイテム持ち込み禁止エリアです！</span></div></li><li>プレイヤー全員（半径10m以内）の位置で：プレイヤー全員（タグbusataなし、半径3m以内）を2795 5 -242へ移動</li></ol>

<h2 id="c1514">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2791, 5, -230)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr><tr><td>3</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1515">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2792, 5, -230)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tp @a 2795 5 -242 45 -33</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員を2795 5 -242へ移動</li></ol>

<h2 id="c1511">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2790, 5, -227)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr><tr><td>3</td><td></td><td><code></code></td></tr><tr><td>4</td><td></td><td><code></code></td></tr><tr><td>5</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1509">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2792, 6, -227)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1513">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2790, 7, -230)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1512">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2793, 7, -228)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1516">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (2793, 7, -227)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code></code></td></tr></tbody></table></div>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
