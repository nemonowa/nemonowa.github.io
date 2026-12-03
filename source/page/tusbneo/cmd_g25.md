---
layout: tusbneo
title: "ネザー：装置26（clone）"
description: "ネザー：装置26（clone）"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ネザー：装置26（clone）</div>

# ネザー：装置26（clone）

チェーン 13 本・コマンド 24 個。

<ul class="toc"><li><a href="#c1783">fill・execute</a></li><li><a href="#c1788">execute・playsound</a></li><li><a href="#c1785">execute・playsound</a></li><li><a href="#c1790">execute・playsound</a></li><li><a href="#c1789">execute・playsound</a></li><li><a href="#c1779">fill</a></li><li><a href="#c1781">execute</a></li><li><a href="#c1780">execute</a></li><li><a href="#c1784">execute</a></li><li><a href="#c1782">execute</a></li><li><a href="#c1787">execute</a></li><li><a href="#c1786">execute</a></li><li><a href="#c1778">clone</a></li></ul>

<h2 id="c1783">fill・execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-470, 57, 1193)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ ~ ~1 ~ ~ 1197 minecraft:bedrock 0 replace minecraft:redstone_block 0</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -470 59 1193 /clone ~ ~ ~ ~ ~ 1198 ~ ~ ~-1 filtered force minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~ ~1〜~ ~ 1197をbedrockで埋める（redstone_blockだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-470 59 1193）で：~ ~ ~〜~ ~ 1198を~ ~ ~-1へ写す</li></ol>

<h2 id="c1788">execute・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 57, 1194)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 66 1202 /fill ~ ~ ~ ~19 ~4 ~ minecraft:air 0 replace minecraft:lit_pumpkin</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.note.harp master @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] -459.0 100 1207.0 0.1 1.4142 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 66 1202）で：~ ~ ~〜~19 ~4 ~をairで埋める（lit_pumpkinだけ）</li><li>音 block.note.harp を鳴らす</li></ol>

<h2 id="c1785">execute・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 57, 1195)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 58 1198 /clone ~ ~ ~ ~19 ~ ~ ~ 70 1202 filtered normal minecraft:lit_pumpkin</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.note.harp master @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] -459.0 100 1207.0 0.1 1.0595 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 58 1198）で：~ ~ ~〜~19 ~ ~を~ 70 1202へ写す</li><li>音 block.note.harp を鳴らす</li></ol>

<h2 id="c1790">execute・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 57, 1196)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 58 1198 /clone ~ ~ ~ ~19 ~ ~ ~ 68 1202 filtered normal minecraft:lit_pumpkin</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.note.harp master @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] -459.0 100 1207.0 0.1 0.8909 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 58 1198）で：~ ~ ~〜~19 ~ ~を~ 68 1202へ写す</li><li>音 block.note.harp を鳴らす</li></ol>

<h2 id="c1789">execute・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 57, 1197)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 58 1198 /clone ~ ~ ~ ~19 ~ ~ ~ 66 1202 filtered normal minecraft:lit_pumpkin</code></td></tr><tr><td>2</td><td></td><td><code>/playsound block.note.harp master @a[x=-470,y=59,z=1188,dx=21,dy=32,dz=31] -459.0 100 1207.0 0.1 0.7071 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 58 1198）で：~ ~ ~〜~19 ~ ~を~ 66 1202へ写す</li><li>音 block.note.harp を鳴らす</li></ol>

<h2 id="c1779">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-470, 59, 1191)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill ~ ~ ~1 ~ ~ 1197 minecraft:bedrock 0 replace minecraft:redstone_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~ ~ ~1〜~ ~ 1197をbedrockで埋める（redstone_blockだけ）</li></ol>

<h2 id="c1781">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 59, 1192)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 61 1200 /fill ~ ~ ~ ~19 77 ~ minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -469 61 1199 /clone ~ ~ ~ ~19 77 ~ ~ ~ ~1 filtered normal minecraft:stained_hardened_clay 1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1200）で：~ ~ ~〜~19 77 ~をairで埋める（stained_hardened_clayだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1199）で：~ ~ ~〜~19 77 ~を~ ~ ~1へ写す</li></ol>

<h2 id="c1780">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 59, 1193)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 61 1200 /fill ~ ~ ~ ~19 77 ~ minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -469 61 1199 /clone ~ ~ ~ ~19 77 ~ ~ ~ ~1 filtered normal minecraft:stained_hardened_clay 4</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1200）で：~ ~ ~〜~19 77 ~をairで埋める（stained_hardened_clayだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1199）で：~ ~ ~〜~19 77 ~を~ ~ ~1へ写す</li></ol>

<h2 id="c1784">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 59, 1194)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 61 1200 /fill ~ ~ ~ ~19 77 ~ minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -469 61 1199 /clone ~ ~ ~ ~19 77 ~ ~ ~ ~1 filtered normal minecraft:stained_hardened_clay 5</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1200）で：~ ~ ~〜~19 77 ~をairで埋める（stained_hardened_clayだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1199）で：~ ~ ~〜~19 77 ~を~ ~ ~1へ写す</li></ol>

<h2 id="c1782">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 59, 1195)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 61 1200 /fill ~ ~ ~ ~19 77 ~ minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -469 61 1199 /clone ~ ~ ~ ~19 77 ~ ~ ~ ~1 filtered normal minecraft:stained_hardened_clay 11</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1200）で：~ ~ ~〜~19 77 ~をairで埋める（stained_hardened_clayだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1199）で：~ ~ ~〜~19 77 ~を~ ~ ~1へ写す</li></ol>

<h2 id="c1787">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 59, 1196)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 61 1200 /fill ~ ~ ~ ~19 77 ~ minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -469 61 1199 /clone ~ ~ ~ ~19 77 ~ ~ ~ ~1 filtered normal minecraft:stained_hardened_clay 10</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1200）で：~ ~ ~〜~19 77 ~をairで埋める（stained_hardened_clayだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1199）で：~ ~ ~〜~19 77 ~を~ ~ ~1へ写す</li></ol>

<h2 id="c1786">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-469, 59, 1197)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute 0-0-4-0-3 -469 61 1200 /fill ~ ~ ~ ~19 77 ~ minecraft:air 0 replace minecraft:stained_hardened_clay</code></td></tr><tr><td>2</td><td></td><td><code>/execute 0-0-4-0-3 -469 61 1199 /clone ~ ~ ~ ~19 77 ~ ~ ~ ~1 filtered normal minecraft:stained_hardened_clay 14</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1200）で：~ ~ ~〜~19 77 ~をairで埋める（stained_hardened_clayだけ）</li><li>固定エンティティ（0-0-4-0-3）の位置（-469 61 1199）で：~ ~ ~〜~19 77 ~を~ ~ ~1へ写す</li></ol>

<h2 id="c1778">clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>DIM-1 (-470, 60, 1191)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/clone ~1 ~1 ~ ~20 ~15 ~ ~1 ~1 1200</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>~1 ~1 ~〜~20 ~15 ~を~1 ~1 1200へ写す</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
