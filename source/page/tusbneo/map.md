---
layout: tusbneo
title: "ワールドの地図"
description: "TUSB NEO のワールドを真上から見た地図。フレーム図鑑の島の位置つき"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ワールドの地図</div>

# ワールドの地図

ワールドを真上から見た地図。ドラッグで移動、ホイール（スマホは2本指）で拡大縮小。印は<a href="frames.html">フレーム図鑑</a>の島で、押すと説明が出る。各ページの <code class="tp">/tp</code> の横の「地図」からもここへ飛べる。

<div id="wmap" class="wmap"><canvas></canvas>
<div class="wmap-bar"><select aria-label="世界"></select><button type="button" data-act="fit">全体</button><label><input type="checkbox" data-act="label" checked> 名前</label><span class="wmap-pos"></span></div>
<div class="wmap-pop" hidden></div></div>

<p class="note">地図は 26.3 に移したワールドから作った。紺色の所は何も無い奈落（このマップは地形を作らない）。灰色の縞の所は、昔の形のまま残っていて読めない区画。上空に浮かぶ物と地上の物は重なって、一番上の物だけが見える。地図の作成日：<span id="wmap-date">—</span></p>

## 自分のワールドを見る

<a href="../../tool/region_viewer.html">リージョンビューア</a>：手元のワールドのフォルダを選ぶと、同じ形の地図を作り、範囲を選んで 3D で見たり、Axiom のブループリント（.bp）に保存したりできる。ワールドはブラウザの中で読むだけで、どこにも送らない。

<script src="map.js" defer></script>
