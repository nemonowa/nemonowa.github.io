---
layout: tusbneo
title: "ワールドの地図"
description: "TUSB NEO のワールドを斜め上から見下ろした地図。フレーム図鑑の島の位置つき"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ワールドの地図</div>

# ワールドの地図

ワールドを南東の斜め上から見下ろした地図。ドラッグで移動、ホイール（スマホは2本指）で拡大縮小。印は<a href="frames.html">フレーム図鑑</a>の島で、押すと説明が出る。各ページの <code class="tp">/tp</code> の横の「地図」からもここへ飛べる。

<div id="wmap" class="wmap"><canvas></canvas>
<div class="wmap-bar"><select aria-label="世界"></select><select aria-label="高さ" title="この高さより上を描かない"></select><button type="button" data-act="fit">全体</button><label><input type="checkbox" data-act="label" checked> 名前</label><span class="wmap-pos"></span></div>
<div class="wmap-pop" hidden></div></div>

<p class="note">地図は 26.3 に移したワールドから作った。紺色の所は何も無い奈落（このマップは地形を作らない）。「高さ」の欄で、その高さより上を取り除いた絵に切り替えられる。下に出る座標は、高さ 64 の面として見た値。地図の作成日：<span id="wmap-date">—</span></p>

## 自分のワールドを見る

<a href="../../tool/region_viewer.html">リージョンビューア</a>：手元のワールドのフォルダを選ぶと、同じ形の地図を作り、範囲を選んで 3D で見たり、Axiom のブループリント（.bp）に保存したりできる。ワールドはブラウザの中で読むだけで、どこにも送らない。

<script src="map.js?v=iso3" defer></script>
