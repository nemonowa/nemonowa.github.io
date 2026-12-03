---
layout: tusbneo
title: "システム解説"
description: "システム解説"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; システム解説</div>

# システム解説

## システム（コマンド駆動）

メインクロック（(-1920,4,-111)）・難易度の自動調整（しきい値 30／70／110／150／190）・レイズ（z-161 ライン）は v12.0.9 と同じ構造。NEO で足されたのは次の2つ。

- <b>ビーコン制圧：</b><code>neobeacon</code>（ビーコン制圧数）の目的と、最後のビーコンの最大出力で攻略完了。
- <b>VIP エリア：</b>亜空間の奥。入場条件のコマンド8件。

## 敵の作り方

スポナーは5,535基（オーバーワールド4,783、ネザー505、エンド247）。<b>3,972基（71.8%）が「HP0の村人に本命を乗せる」方式</b>。乗っているモブまで数えると、Skeleton 1,227、Zombie 974、FallingSand 622、PigZombie 507、Guardian 434、Bat 344。

オーバーワールド：同時上限10以下 65.2%、30以上 14.3%、作動範囲16以下 84.8%、間隔の中央値 150〜200tick。壁内に隠れるスポナーは 9.3%。

名前付きのモブ設定は528種。HPが分かる398種で中央値 60、p90 615、100超は147種。HPが最も高い設定は flマクラエル・ドリーマー（Skeleton 2,000）、The Old One（Zombie 2,000）、パティシエレジェンド（1,800）で、いずれも悪夢世界。

### ボス（summon設定値）

<table><tr><th>名前</th><th>基本</th><th>HP</th><th>その他</th></tr><tr><td>SK</td><td>WitherBoss</td><td>1,024</td><td>衝撃吸収4,000・攻撃100。⇞⇞TERMINATOR UPGRADED⇞⇞ を乗せる（前回のレポートで確認）</td></tr><tr><td>浄罪の獄炎龍</td><td>WitherBoss</td><td>850</td><td>NoAI・無敵の置物（ネザー煉獄）</td></tr></table>

## 宝箱の等級（loot table rank1〜10）

loot table は166ファイル。オーバーワールドのチェスト4,708個のうち Items入り2,782、LootTable指定1,578、空348。

<table><tr><th>区画</th><th>rank宝箱</th><th>平均rank</th></tr><tr><td>悪夢世界</td><td>331</td><td>7.95</td></tr><tr><td>other（範囲外）</td><td>142</td><td>6.94</td></tr><tr><td>トカルトコルデ</td><td>207</td><td>6.54</td></tr><tr><td>異常世界</td><td>153</td><td>6.38</td></tr><tr><td>羊毛世界</td><td>237</td><td>6.24</td></tr><tr><td>テーブルマウンテン</td><td>52</td><td>5.98</td></tr><tr><td>クラウディア</td><td>19</td><td>4.95</td></tr><tr><td>地下世界</td><td>20</td><td>3.65</td></tr><tr><td>ガリバーランド</td><td>32</td><td>2.44</td></tr></table>

エンチャント付きスタック5,730のうち上限超えは56.4%（3,231）。

## 罠と仕掛け

<table><tr><th>ブロック</th><th>数</th><th>主な区画</th></tr><tr><td>感圧板</td><td>1,953</td><td></td></tr><tr><td>TNT</td><td>1,530</td><td>異常世界 1,014</td></tr><tr><td>トラップチェスト</td><td>1,473</td><td>悪夢世界 593</td></tr><tr><td>ピストン</td><td>1,423</td><td></td></tr><tr><td>ボタン</td><td>1,044</td><td></td></tr><tr><td>ディスペンサー</td><td>658</td><td></td></tr><tr><td>レバー</td><td>591</td><td></td></tr></table>

## 版ごとの比較

<table><tr><th>指標</th><th>v9.1.4</th><th>v12.0.9</th><th>NEO 12.3.29</th></tr><tr><td>区画（OW）</td><td>4＋待機場所</td><td>6</td><td>10</td></tr><tr><td>スポナー（全）</td><td>2,601</td><td>3,078</td><td>5,535</td></tr><tr><td>壁内率</td><td>40.8%</td><td>11.6%</td><td>9.3%</td></tr><tr><td>コマンドブロック</td><td>725</td><td>5,706</td><td>8,333</td></tr><tr><td>名前付きモブ</td><td>61</td><td>259</td><td>528</td></tr><tr><td>名前付きアイテム種</td><td>186</td><td>614</td><td>1,236</td></tr><tr><td>上限超えエンチャント</td><td>91.0%</td><td>66.4%</td><td>56.4%</td></tr></table>

v12.0.9 との詳しい違いは別ファイル「TUSB NEO と v12.0.9 の違い」にまとめた。

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
