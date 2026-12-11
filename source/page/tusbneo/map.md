---
layout: tusbneo
title: "ワールドマップ"
description: "TUSB NEO のワールドを斜め上から見下ろした地図。フレーム一覧の島の位置つき"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; ワールドマップ</div>

# ワールドマップ

ワールドを南東の斜め上から見下ろした地図。ドラッグで移動、ホイール（スマホは2本指）で拡大縮小。印は<a href="frames.html">フレーム一覧</a>の島で、押すと説明が出る。各ページの <code class="tp">/tp</code> の横の「地図」からもここへ飛べる。

<div id="wmap" class="wmap"><canvas></canvas>
<div class="wmap-bar"><select aria-label="世界"></select><select aria-label="高さ" title="この高さより上を描かない"></select><button type="button" data-act="fit">全体</button><label><input type="checkbox" data-act="label" checked> 名前</label><span class="wmap-pos"></span></div>
<div class="wmap-pop" hidden></div></div>

<p class="note">地図は 26.3 に移したワールドから作った。紺色の所は何も無い奈落（このマップは地形を作らない）。「高さ」の欄で、その高さより上を取り除いた絵に切り替えられる。下に出る座標は、高さ 64 の面として見た値。地図の作成日：<span id="wmap-date">—</span></p>

<h2 id="areas">エリア</h2>

攻略の舞台になる区画。範囲はコマンドの AreaChangeFlag から取り出した。

<div class="cards"><a class="card" href="area_spawn.html"><b>交易島・システム区画 (スポーン)</b><span>交易島とシステム区画（メインクロック・難易度調整・レイズ）。範囲は TE の密度から切り出した推定。</span><i>スポナー 3</i></a><a class="card" href="area_sky.html"><b>異常世界 (Skylands)</b><span>異常世界（ID 0）。開始の空島群。v12 で上空にあった TNT 4,914個の塊は無くなり、TNTは1,014個。</span><i>スポナー 211</i></a><a class="card" href="area_under.html"><b>地下世界 (Underworld)</b><span>地下世界（ID 1）。壁面の61%が岩盤。スポナーは v12 の27基から223基へ増えた。</span><i>スポナー 223</i></a><a class="card" href="area_cloudia.html"><b>クラウディア (Cloudia)</b><span>クラウディア（ID 10）。壁面の60%がバリア。スポナー157基。</span><i>スポナー 157</i></a><a class="card" href="area_table.html"><b>テーブルマウンテン</b><span>テーブルマウンテン（ID 11）。壁面の27%がシルバーフィッシュ入りの石。</span><i>スポナー 235</i></a><a class="card" href="area_gulliver.html"><b>ガリバーランド</b><span>ガリバーランド（ID 12）。スポナー9→111基、rank宝箱の平均2.44と序盤向けに作り替えられた。</span><i>スポナー 111</i></a><a class="card" href="area_ice.html"><b>トカルトコルデ (IceSheetFloat)</b><span>トカルトコルデ（ID 13）。最大の区画。スポナー2,160基（OWの45%）。</span><i>スポナー 2,160</i></a><a class="card" href="area_devil.html"><b>悪夢世界 (DevilWorld)</b><span>悪夢世界（ID 4）。NEO で追加。トラップチェスト593個、rank宝箱331個（平均7.95）。HP2,000級の敵が集まる。</span><i>スポナー 499</i></a><a class="card" href="area_apoc.html"><b>亜空間・VIP (Apocalypsis)</b><span>亜空間（ID 6）と VIP（ID 18）。NEO で追加。最終盤。スポナー716基、ビーコン制圧と最終ボス SK。</span><i>スポナー 716</i></a><a class="card" href="area_wool.html"><b>羊毛世界 (Wool)</b><span>羊毛世界（ID 8）。NEO で追加。範囲はコマンドに無く、前回の解析の範囲を使った（推定）。</span><i>スポナー 122</i></a><a class="card" href="area_library.html"><b>大図書館 (Library)</b><span>大図書館（ID 15）。NEO で追加。壁面の69%がバリアの屋内。魔導書系の敵。</span><i>スポナー 250</i></a><a class="card" href="area_nether.html"><b>ネザー (Nether)</b><span>万象焦がす灼熱世界。フレームは 6。龍骨・大火山と、その上の十字路、金床頭らのデイドラ庭園、煉獄がある。</span><i>攻略対象 6</i></a><a class="card" href="area_end.html"><b>エンド (The End)</b><span>最後の世界。フレームは 3。奈落地帯・大門地帯を抜けて、王の間へ向かう。</span><i>攻略対象 4</i></a></div>

## 自分のワールドを見る

<a href="../../tool/region_viewer.html">リージョンビューア</a>：手元のワールドのフォルダを選ぶと、同じ形の地図を作り、範囲を選んで 3D で見たり、Axiom のブループリント（.bp）に保存したりできる。ワールドはブラウザの中で読むだけで、どこにも送らない。

<script src="map.js?v=iso3" defer></script>
