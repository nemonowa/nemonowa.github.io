---
layout: tusbneo
title: "クラウディア (Cloudia)：装置22（setblock）"
description: "クラウディア (Cloudia)：装置22（setblock）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; クラウディア (Cloudia)：装置22（setblock）</div>

# クラウディア (Cloudia)：装置22（setblock）

チェーン 12 本・コマンド 27 個。

<ul class="toc"><li><a href="#c1131">空</a></li><li><a href="#c1137">空</a></li><li><a href="#c1136">clone</a></li><li><a href="#c1130">setblock</a></li><li><a href="#c1140">gateway</a></li><li><a href="#c1134">空</a></li><li><a href="#c1142">空</a></li><li><a href="#c1135">空</a></li><li><a href="#c1143">空</a></li><li><a href="#c1133">空</a></li><li><a href="#c1141">空</a></li><li><a href="#c1139">空</a></li></ul>

<h2 id="c1131">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2721, 59, 203)</td></tr><tr><td>先頭</td><td>リピート・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1137">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2721, 65, 203)</td></tr><tr><td>先頭</td><td>リピート・常に動く（auto）</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>リピート</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1136">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2721, 57, 197)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g21.html#c1130">setblock</a> <small>(-2721,59,197)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~ ~-1 ~ ~ ~-1 ~ ~ ~4 ~ </code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~-1 ~〜~ ~-1 ~を~ ~4 ~へ写す</li></ol>

<h2 id="c1130">setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2721, 59, 197)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_g21.html#c1130">setblock</a> <small>(-2721,59,197)</small></td></tr><tr><td>呼び出し先</td><td><a href="cmd_g21.html#c1130">setblock</a> <small>(-2721,59,197)</small><br><a href="cmd_g21.html#c1136">clone</a> <small>(-2721,57,197)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/setblock ~ ~-1 ~ minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~-1 ~にredstone_blockを置く</li></ol>

<h2 id="c1140">gateway</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2721, 60, 201)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>
 /fill -2718 61 202 -2724 65 201 minecraft:air 0</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/scoreboard players test Sightseeing Settings * 0</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/fill -2721 62 235 -2721 63 235 minecraft:end_gateway 0 replace {ExactTeleport:true,ExitPortal:{X:2772,Y:18,Z:90},Age:-9223372036854775808l}</code></td></tr><tr><td>4</td><td>条件付き </td><td><code>/say 亜空間が解放された！</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li><b>（前が成功した時だけ）</b>Sightseeingの Settings が *〜0 か調べる</li><li><b>（前が成功した時だけ）</b>-2721 62 235〜-2721 63 235をend_gatewayで埋める（{ExactTeleport:true,ExitPortal:{X:2772,Y:18,Z:90},Age:-9223372036854775808l}だけ）</li><li><b>（前が成功した時だけ）</b>チャットに「亜空間が解放された！」</li></ol>

<h2 id="c1134">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2722, 60, 203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr><tr><td>3</td><td>条件付き </td><td><code></code></td></tr><tr><td>4</td><td></td><td><code></code></td></tr><tr><td>5</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1142">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2720, 60, 203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1135">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2724, 61, 203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr><tr><td>3</td><td>条件付き </td><td><code></code></td></tr><tr><td>4</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1143">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2718, 61, 203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr><tr><td>3</td><td>条件付き </td><td><code></code></td></tr><tr><td>4</td><td></td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1133">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2722, 64, 203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>条件付き インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1141">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2720, 64, 203)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>条件付き インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c1139">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-2721, 64, 204)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>条件付き チェーン</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code></code></td></tr><tr><td>3</td><td></td><td><code></code></td></tr></tbody></table></div>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
