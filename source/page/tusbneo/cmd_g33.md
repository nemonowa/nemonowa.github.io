---
layout: tusbneo
title: "ネザー：装置34（「装置が動きだした。」）"
description: "ネザー：装置34（「装置が動きだした。」）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置34（「装置が動きだした。」）</div>

# ネザー：装置34（「装置が動きだした。」）

チェーン 5 本・コマンド 20 個。

<ul class="toc"><li><a href="#c1809">fill・entitydata</a></li><li><a href="#c1810">「足場がリセットされた。」</a></li><li><a href="#c1807">「装置が止まった。」</a></li><li><a href="#c1806">「装置が動きだした。」</a></li><li><a href="#c1808">「装置が止まった。」</a></li></ul>

<h2 id="c1809">fill・entitydata</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-459, 58, 1204)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>6個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/entitydata 0-0-4-0-3 {NoGravity:true}</code></td></tr><tr><td>2</td><td></td><td><code>/fill -460 64 1206 -459 64 1207 stained_glass_pane 15 replace stained_glass_pane</code></td></tr><tr><td>3</td><td></td><td><code>/fill -469 66 1202 -450 70 1202 minecraft:air 0 replace minecraft:lit_pumpkin</code></td></tr><tr><td>4</td><td></td><td><code>/fill -469 61 1200 -450 77 1200 minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>5</td><td></td><td><code>/fill -470 57 1192 -470 59 1197 minecraft:bedrock 0 replace minecraft:redstone_block 0</code></td></tr><tr><td>6</td><td></td><td><code>/say パターン６を初期化しました。</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）のデータを書き換える</li><li>-460 64 1206〜-459 64 1207をstained_glass_paneで埋める（stained_glass_paneだけ）</li><li>-469 66 1202〜-450 70 1202をairで埋める（lit_pumpkinだけ）</li><li>-469 61 1200〜-450 77 1200をairで埋める（stained_hardened_clayだけ）</li><li>-470 57 1192〜-470 59 1197をbedrockで埋める（redstone_blockだけ）</li><li>チャットに「パターン６を初期化しました。」</li></ol>

<h2 id="c1810">「足場がリセットされた。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-461, 58, 1205)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>3個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s5.html#c1805">clone</a> <small>(-471,64,1208)</small><br><a href="cmd_s5.html#c1811">clone</a> <small>(-448,64,1208)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -469 61 1200 -450 77 1200 minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/fill -470 59 1192 -470 59 1197 minecraft:bedrock 0 replace minecraft:redstone_block 0</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] {&quot;text&quot;:&quot;足場がリセットされた。&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-469 61 1200〜-450 77 1200をairで埋める（stained_hardened_clayだけ）</li><li>-470 59 1192〜-470 59 1197をbedrockで埋める（redstone_blockだけ）</li><li>プレイヤー全員（範囲内）に「足場がリセットされた。」と表示<div class="mcpv">足場がリセットされた。</div></li></ol>

<h2 id="c1807">「装置が止まった。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-457, 60, 1208)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>4個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s5.html#c1794">clone</a> <small>(-458,78,1198)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code>/fill -460 64 1206 -459 64 1207 minecraft:stained_glass_pane 14 replace minecraft:stained_glass_pane</code></td></tr><tr><td>3</td><td></td><td><code>/entitydata 0-0-4-0-3 {NoGravity:true}</code></td></tr><tr><td>4</td><td></td><td><code>/tellraw @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] {&quot;text&quot;:&quot;装置が止まった。&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-460 64 1206〜-459 64 1207をstained_glass_paneで埋める（stained_glass_paneだけ）</li><li>固定エンティティ（0-0-4-0-3）のデータを書き換える</li><li>プレイヤー全員（範囲内）に「装置が止まった。」と表示<div class="mcpv">装置が止まった。</div></li></ol>

<h2 id="c1806">「装置が動きだした。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-461, 60, 1209)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -460 64 1206 -459 64 1207 minecraft:stained_glass_pane 5 replace minecraft:stained_glass_pane</code></td></tr><tr><td>2</td><td></td><td><code>/entitydata 0-0-4-0-3 {NoGravity:false}</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] {&quot;text&quot;:&quot;装置が動きだした。&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-460 64 1206〜-459 64 1207をstained_glass_paneで埋める（stained_glass_paneだけ）</li><li>固定エンティティ（0-0-4-0-3）のデータを書き換える</li><li>プレイヤー全員（範囲内）に「装置が動きだした。」と表示<div class="mcpv">装置が動きだした。</div></li></ol>

<h2 id="c1808">「装置が止まった。」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-458, 60, 1209)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>4個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr><tr><td>2</td><td></td><td><code>/fill -460 64 1206 -459 64 1207 minecraft:stained_glass_pane 14 replace minecraft:stained_glass_pane</code></td></tr><tr><td>3</td><td></td><td><code>/entitydata 0-0-4-0-3 {NoGravity:true}</code></td></tr><tr><td>4</td><td></td><td><code>/tellraw @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] {&quot;text&quot;:&quot;装置が止まった。&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-460 64 1206〜-459 64 1207をstained_glass_paneで埋める（stained_glass_paneだけ）</li><li>固定エンティティ（0-0-4-0-3）のデータを書き換える</li><li>プレイヤー全員（範囲内）に「装置が止まった。」と表示<div class="mcpv">装置が止まった。</div></li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
