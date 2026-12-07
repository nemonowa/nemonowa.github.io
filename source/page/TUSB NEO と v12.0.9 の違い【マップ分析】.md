---
layout: article
color: "#2FC4C4"
subtitle: "§8= §7旧版§8と§bNEO§8の§6差分§8 ="
title: "TUSB NEO と v12.0.9 の違い"
description: "The Unusual SkyBlock 12.0.9 と flNEO_WORLD ver12.3.29（どちらも Minecraft 1.10.2）を、同じ作業用スクリプト・同じ区画の定義で集計して比べた。"
crumb: "NEXUS ／ 記録 ／ マップ分析"
author: nemo
date: 2026-12-03
tags: ["マップ分析", "TUSB"]
---

The Unusual SkyBlock 12.0.9 と flNEO_WORLD ver12.3.29（どちらも Minecraft 1.10.2）を、同じ作業用スクリプト・同じ区画の定義で集計して比べた。

## 要約

- <b class="mc-gold">NEO は v12.0.9 の上に足した作品。</b>v12.0.9 のコマンド（重複を除いて4,807種）のうち4,537種（94%）が NEO にそのまま残っている。メインクロック・難易度の式としきい値・レイズ・村人キャリア方式・宝箱の rank 配置は変わっていない。
- <b class="mc-gold">区画が4つ増えた：</b>悪夢世界・亜空間とVIP・羊毛世界・大図書館。スポナーは3,078→5,535、チェスト（OW）は2,043→4,708、コマンドブロックは5,706→8,333と、ほぼ倍になった。
- <b class="mc-gold">最終目標が変わった：</b>島の攻略率だけだった目標に、「5つのビーコン＋最後のビーコンを最大出力」と最終ボス SK、達成者の team argonaute が足された。
- <b class="mc-gold">罰が強くなった：</b>クリエイティブを検出すると ApocalypseCreeper を全エンティティの位置に召喚する不正対策が加わった（v12 には無い）。
- <b class="mc-gold">文章が増えた：</b>本11→84冊（v12 はほぼレシピ本、NEO はルール・物語・漂流記など）。看板の文は重複を除いて622→926種、うち437種が共通。
- <b class="mc-gold">既存の区画も手直しされた：</b>地下世界のスポナー27→223、ガリバーランド9→111（rank平均5.08→2.44で序盤向けに）。異常世界上空の TNT 4,914個の塊は撤去された。

## 主な指標

| 指標 | v12.0.9 | NEO 12.3.29 |
|---|---|---|
| 区画（OW） | <span class="mc-gray">6</span> | <span class="mc-aqua">10</span> |
| スポナー（OW／全） | <span class="mc-gray">2,543／3,078</span> | <span class="mc-aqua">4,783／5,535</span> |
| 村人キャリア | <span class="mc-gray">70.4%</span> | <span class="mc-aqua">71.8%</span> |
| 壁内率 | <span class="mc-gray">11.6%</span> | <span class="mc-aqua">9.3%</span> |
| 同時上限 ≤10／≥30（OW） | <span class="mc-gray">80.2%／4.2%</span> | <span class="mc-aqua">65.2%／14.3%</span> |
| コマンドブロック | <span class="mc-gray">5,706</span> | <span class="mc-aqua">8,333</span> |
| 看板（中身あり） | <span class="mc-gray">2,185</span> | <span class="mc-aqua">5,789</span> |
| tellraw | <span class="mc-gray">681</span> | <span class="mc-aqua">891</span> |
| 本 | <span class="mc-gray">11</span> | <span class="mc-aqua">84</span> |
| 名前付きモブ | <span class="mc-gray">259</span> | <span class="mc-aqua">528</span> |
| 名前付きHP 中央値／p90 | <span class="mc-gray">47.5／250</span> | <span class="mc-aqua">60.0／615</span> |
| チェスト（OW） | <span class="mc-gray">2,043</span> | <span class="mc-aqua">4,708</span> |
| loot table ファイル | <span class="mc-gray">113</span> | <span class="mc-aqua">166</span> |
| 名前付きアイテム種 | <span class="mc-gray">614</span> | <span class="mc-aqua">1236</span> |
| 上限超えエンチャント | <span class="mc-gray">66.4%</span> | <span class="mc-aqua">56.4%</span> |
| 宝箱の番人（名前付き／普通） | <span class="mc-gray">23.1%／19.5%</span> | <span class="mc-aqua">36.9%／27.9%</span> |
| 村人の取引 | <span class="mc-gray">648</span> | <span class="mc-aqua">1,901</span> |

## 既存の区画の変化

区画の範囲はどちらも AreaChangeFlag の矩形（同じ値）で割り当てた。

| 区画 | スポナー | 壁内率 | rank平均 | rank宝箱 | 空洞量 | 主な壁面素材 |
|---|---|---|---|---|---|---|
| 交易島・システム区画 (スポーン) | <span class="mc-gray">2</span> → <span class="mc-aqua">3</span> | <span class="mc-gray">0%</span> → <span class="mc-aqua">33%</span> | <span class="mc-gray">－</span> → <span class="mc-aqua">－</span> | <span class="mc-gray">0</span> → <span class="mc-aqua">0</span> | <span class="mc-gray">114万</span> → <span class="mc-aqua">114万</span> | <span class="mc-gray">色付き粘土・グロウストーン</span> → <span class="mc-aqua">色付き粘土・グロウストーン</span> |
| 異常世界 (Skylands) | <span class="mc-gray">280</span> → <span class="mc-aqua">227</span> | <span class="mc-gray">69%</span> → <span class="mc-aqua">41%</span> | <span class="mc-gray">6.22</span> → <span class="mc-aqua">6.38</span> | <span class="mc-gray">145</span> → <span class="mc-aqua">153</span> | <span class="mc-gray">759万</span> → <span class="mc-aqua">779万</span> | <span class="mc-gray">石・葉</span> → <span class="mc-aqua">羊毛・原木</span> |
| 地下世界 (Underworld) | <span class="mc-gray">27</span> → <span class="mc-aqua">223</span> | <span class="mc-gray">7%</span> → <span class="mc-aqua">4%</span> | <span class="mc-gray">3.64</span> → <span class="mc-aqua">3.65</span> | <span class="mc-gray">22</span> → <span class="mc-aqua">20</span> | <span class="mc-gray">10,637万</span> → <span class="mc-aqua">10,556万</span> | <span class="mc-gray">岩盤・ストラクチャーヴォイド</span> → <span class="mc-aqua">岩盤・ストラクチャーヴォイド</span> |
| クラウディア (Cloudia) | <span class="mc-gray">110</span> → <span class="mc-aqua">157</span> | <span class="mc-gray">0%</span> → <span class="mc-aqua">1%</span> | <span class="mc-gray">5.32</span> → <span class="mc-aqua">4.95</span> | <span class="mc-gray">22</span> → <span class="mc-aqua">19</span> | <span class="mc-gray">836万</span> → <span class="mc-aqua">1,114万</span> | <span class="mc-gray">ストラクチャーヴォイド・バリア</span> → <span class="mc-aqua">バリア・色付き粘土</span> |
| テーブルマウンテン | <span class="mc-gray">189</span> → <span class="mc-aqua">237</span> | <span class="mc-gray">20%</span> → <span class="mc-aqua">18%</span> | <span class="mc-gray">5.85</span> → <span class="mc-aqua">5.98</span> | <span class="mc-gray">62</span> → <span class="mc-aqua">52</span> | <span class="mc-gray">139万</span> → <span class="mc-aqua">139万</span> | <span class="mc-gray">ストラクチャーヴォイド・シルバーフィッシュ石</span> → <span class="mc-aqua">シルバーフィッシュ石・二重ハーフ石</span> |
| ガリバーランド | <span class="mc-gray">9</span> → <span class="mc-aqua">111</span> | <span class="mc-gray">11%</span> → <span class="mc-aqua">2%</span> | <span class="mc-gray">5.08</span> → <span class="mc-aqua">2.44</span> | <span class="mc-gray">12</span> → <span class="mc-aqua">32</span> | <span class="mc-gray">59万</span> → <span class="mc-aqua">209万</span> | <span class="mc-gray">ストラクチャーヴォイド・色付き粘土</span> → <span class="mc-aqua">ストラクチャーヴォイド・色付き粘土</span> |
| トカルトコルデ (IceSheetFloat) | <span class="mc-gray">1926</span> → <span class="mc-aqua">2160</span> | <span class="mc-gray">3%</span> → <span class="mc-aqua">3%</span> | <span class="mc-gray">6.46</span> → <span class="mc-aqua">6.54</span> | <span class="mc-gray">206</span> → <span class="mc-aqua">207</span> | <span class="mc-gray">10,275万</span> → <span class="mc-aqua">10,301万</span> | <span class="mc-gray">氷・氷塊</span> → <span class="mc-aqua">氷・氷塊</span> |

クラウディア・テーブルマウンテンでは、v12 で壁面の最多だったストラクチャーヴォイドが NEO では上位から消え、バリアやシルバーフィッシュ石が上位になった。置き換えの理由は確かめていない（推定もしない）。
{:.note}

## NEO で増えた区画

| 区画 | スポナー | rank平均 | 空洞量 | 主な壁面素材 |
|---|---|---|---|---|
| 悪夢世界 (DevilWorld) | 495 | 7.95 | 1,133万 | プリズマリン・石炭B・色付き粘土 |
| 亜空間・VIP (Apocalypsis) | 716 | － | 1,833万 | バリア・石レンガ・石 |
| 羊毛世界 (Wool) | 124 | 6.24 | 633万 | 羊毛・色付きガラス・板材 |
| 大図書館 (Library) | 268 | － | 9,547万 | バリア・本棚・プリズマリン |

羊毛世界の範囲は AreaChangeFlag の形で見つからず、前回の解析の範囲を使った（推定）。
{:.note}

## システムの変化

| 仕組み | v12.0.9 | NEO |
|---|---|---|
| メインクロック | <span class="mc-gray">(-1920,4,-111) の clone</span> | <span class="mc-aqua">同じ</span> |
| 難易度の自動調整 | <span class="mc-gray">2乗＋攻略率、30/70/110/150/190</span> | <span class="mc-aqua">同じ</span> |
| レイズ（復活） | <span class="mc-gray">RaiseEnd のタグ遷移</span> | <span class="mc-aqua">同じ</span> |
| 島の攻略 | <span class="mc-gray">エンダーアイで攻略数・攻略率</span> | <span class="mc-aqua">同じ</span> |
| 最終目標 | <span class="mc-gray">－</span> | <span class="mc-aqua">ビーコン5基＋最大出力（neobeacon）</span> |
| 最終ボス | <span class="mc-gray">－</span> | <span class="mc-aqua">SK（WitherBoss、衝撃吸収4,000）</span> |
| 攻略者の表示 | <span class="mc-gray">－</span> | <span class="mc-aqua">team argonaute・「TUSBneoを攻略した」</span> |
| 不正対策 | <span class="mc-gray">持ち込み制限の転送（BringItemError）</span> | <span class="mc-aqua">＋ApocalypseCreeper（8件）</span> |
| VIP エリア | <span class="mc-gray">－</span> | <span class="mc-aqua">入場条件つき（8件）</span> |

NEO だけにあるコマンドは1,703種。多い動詞は execute 459、scoreboard 342、tellraw 141、summon 135、setblock 133、clone 132。逆に NEO で消えた v12 のコマンドは270種だけ。

## 敵の変化

名前付きのモブ設定は 259→528種。共通249種、**NEO で追加279種**、削除10種。追加の主な出現区画：other 53、悪夢世界 (DevilWorld) 51、亜空間・VIP (Apocalypsis) 37、異常世界 (Skylands) 34、羊毛世界 (Wool) 22、クラウディア (Cloudia) 20。HP の中央値は47.5→60、p90 は250→615。

共通のモブで HP が変わったのは3種だけ：ガストキャリアー（100→50）、バンパーストーム（100→150）、Grumm（140→600）。既存の敵はほぼそのままで、強い敵は新しい区画に足された。

削除10種：???、チュートリアル12、ナイトメアアイ、マツキヨ、台座へはめると...、悪夢の粉、＝現在地：ガリバーランド＝、＝現在地：テーブルマウンテン＝、ｳｨｯｸｱｼｯﾄﾞｽﾊﾟｲﾀﾞ-、ｽｹﾙﾄﾝﾗｲﾀﾞｰ。

### 追加されたモブ（設定数の多い順、上位40）

| 敵 | 基本 | HP | 設定数 | 主な出現 |
|---|---|---|---|---|
| レーザーコア | MinecartSpawner | 標準 | 761 | 亜空間・VIP (Apocalypsis)、異常世界 (Skylands) |
| サブマリンメーカー | Guardian | 200.0 | 755 | 亜空間・VIP (Apocalypsis)、異常世界 (Skylands) |
| ⇞⇞ 理不尽ﾉ使者 UPGRADED ⇞⇞ | PigZombie | 300.0 | 380 | 亜空間・VIP (Apocalypsis)、異常世界 (Skylands) |
| シルバーコロニー | Silverfish | 10.0 | 202 | 悪夢世界 (DevilWorld) |
| ⇞⇞ どら様 UPGRADED ⇞⇞ | Skeleton | 320.0 | 176 | 亜空間・VIP (Apocalypsis) |
| THE BUG | Bat | 400.0 | 143 | 亜空間・VIP (Apocalypsis) |
| 炎撃の魔製書 | Zombie | 300.0 | 120 | 大図書館 (Library) |
| 虚脱の魔術本 | Zombie | 300.0 | 116 | 大図書館 (Library) |
| 蠱毒の魔印本 | Zombie | 300.0 | 112 | 大図書館 (Library) |
| 凍てば。 | Rabbit | 200.0 | 105 | トカルトコルデ (IceSheetFloat) |
| 探窟家「満ちた絶望」 | Zombie | 80.0 | 104 | 地下世界 (Underworld) |
| スプラッシュコロニー | ThrownPotion | 標準 | 101 | 悪夢世界 (DevilWorld) |
| 探窟家「堕ちた狭間」 | Zombie | 40.0 | 90 | 地下世界 (Underworld) |
| 新世代のスポナーオーラ | AreaEffectCloud | 標準 | 90 | 亜空間・VIP (Apocalypsis)、異常世界 (Skylands) |
| 探窟家「来たる忌避」 | Zombie | 120.0 | 78 | 地下世界 (Underworld) |
| どら氏 | Skeleton | 80.0 | 76 | テーブルマウンテン、異常世界 (Skylands) |
| ふわっち | ThrownPotion | 標準 | 74 | 地下世界 (Underworld) |
| 魔樹 | Enderman | 800.0 | 70 | ガリバーランド、異常世界 (Skylands) |
| 宵闇の妖魔本 | Zombie | 700.0 | 68 | 大図書館 (Library) |
| 闇を抱える可愛いもの | PigZombie | 700.0 | 66 | 悪夢世界 (DevilWorld) |
| noGrumm | Giant | 927.0 | 63 | 亜空間・VIP (Apocalypsis) |
| 炎撃の波動 | AreaEffectCloud | 標準 | 60 | 大図書館 (Library) |
| 虚脱の波動 | AreaEffectCloud | 標準 | 58 | 大図書館 (Library) |
| 蠱毒の波動 | AreaEffectCloud | 標準 | 56 | 大図書館 (Library) |
| 碧く、澄み渡れ。 | ThrownPotion | 標準 | 52 | トカルトコルデ (IceSheetFloat) |
| ハイエンド | Zombie | 700.0 | 50 | 悪夢世界 (DevilWorld) |
| 本ｦ静ｶﾆ読ﾐﾀｲ者 | PigZombie | 500.0 | 44 | 大図書館 (Library) |
| 暴風様 | Skeleton | 100.0 | 42 | 悪夢世界 (DevilWorld) |
| マリオネット | Zombie | 100.0 | 41 | 悪夢世界 (DevilWorld) |
| 魔氷樹 | Enderman | 1000.0 | 40 | トカルトコルデ (IceSheetFloat)、異常世界 (Skylands) |
| ブラックホールジェネレーター | Skeleton | 750.0 | 40 | 悪夢世界 (DevilWorld) |
| 排出口 | MinecartSpawner | 標準 | 38 | 異常世界 (Skylands) |
| $50 | Villager | 50.0 | 38 | 亜空間・VIP (Apocalypsis) |
| LOTO⇞⇞UPGRADED⇞⇞ | Bat | 900.0 | 36 | クラウディア (Cloudia) |
| 呪撃の波動 | AreaEffectCloud | 標準 | 34 | 大図書館 (Library) |
| スペリオ・マリオネット | Zombie | 400.0 | 34 | 悪夢世界 (DevilWorld) |
| スターブラスター | Zombie | 500.0 | 32 | 悪夢世界 (DevilWorld) |
| $250 | Villager | 250.0 | 29 | 亜空間・VIP (Apocalypsis) |
| 俺は人間を辞めたぞぉ!! | Zombie | 300.0 | 26 | 悪夢世界 (DevilWorld) |
| おさかな天国 | Guardian | 110.0 | 26 | 悪夢世界 (DevilWorld) |

## アイテムの変化

名前付きアイテムは 614→1,236種。共通515種、**NEO で追加721種**、削除99種。追加の主な場所：other 358、地下世界 (Underworld) 72、異常世界 (Skylands) 67、羊毛世界 (Wool) 54、クラウディア (Cloudia) 51、大図書館 (Library) 39。上限超えエンチャントの割合は66.4%→56.4%。

共通のアイテムでエンチャントが変わったのは7種：鍵解除（－→幸運1）、ガーンデーヴァ（パワー11 パンチ3 無限1 KB6→パワー11 パンチ3 無限1）、Adv.松明（－→KB1）、彼岸花（火10→無限10）、雪の剣（－→フレイム1）、チャンドラダヌス（火10 パワー5 フレイム20→鋭5 火20 パワー10 フレイム20）、氷の剣（－→無限1）。

追加の上位：禁忌・俺は人間をやめるぞっ！（520）、 破魔矢 ya-—→（343）、音の出るゴミ（333）、中級羊毛（328）、上級羊毛（302）、初級羊毛（200）、みんな丸太は持ったな!!（192）、= マネー =（123）、圧縮ダイヤモンド（113）、秘密羊毛の印玉（100）、エンチャントされた金リンゴ()（97）、ダメな魔女でも分かる魔法が出るスポナー（76）、上級商人会合招待状（68）、wool特級羊毛wool（67）、不屈の花（58）、灰（52）、黄玉（42）、残夢（36）、❍知恵の果実❍（35）、制圧装備（33）。

削除の上位（多くはシステム用の部品）：何もはいっていない(ようにみえる)スポナー（6）、ミラーアーマー（4）、プリズムソーサラー（4）、  シマトラ（4）、リベラフレイム（4）、封印コマブロ（3）、熱い赤粉（3）、DamageTrap（3）、スポナーブレイカー（2）、cthulhuくとぅるあーcthulhu（2）、装飾ビーコン（2）、デュラハンコマンドブロック（2）、氷塊積み上げ（2）、shop村人マーカー（2）、トカルトスポナー（2）。

## 罠と仕掛けの変化

| ブロック | v12.0.9 | NEO |
|---|---|---|
| 感圧板 | <span class="mc-gray">1,360</span> | <span class="mc-aqua">1,953</span> |
| TNT | <span class="mc-gray">5,719</span> | <span class="mc-aqua">1,530</span> |
| トラップチェスト | <span class="mc-gray">620</span> | <span class="mc-aqua">1,473</span> |
| ピストン | <span class="mc-gray">259</span> | <span class="mc-aqua">1,423</span> |
| ボタン | <span class="mc-gray">258</span> | <span class="mc-aqua">1,044</span> |
| レバー | <span class="mc-gray">391</span> | <span class="mc-aqua">591</span> |
| トリップワイヤーフック | <span class="mc-gray">126</span> | <span class="mc-aqua">95</span> |
| ディスペンサー | <span class="mc-gray">351</span> | <span class="mc-aqua">658</span> |

TNT が減ったのは異常世界上空の塊（(76〜103,225〜252,1〜28)、4,914個）が撤去されたため。トラップチェストは悪夢世界で593個増え、ピストン・ボタンも新区画で増えた。

## 解析方法と注意

両ワールドを同じ作業用スクリプト（チャンク外TEの除外、AreaChangeFlag の矩形での区画割り当て、1.9以降の形式への対応、壊れたNBTの正規化）で集計した。コマンド・看板の「共通」は文字列の完全一致で数えたので、座標だけ変えた物は別物として数えている。推定のまま：羊毛世界と交易島・システム区画の範囲、ストラクチャーヴォイドが置き換わった理由、ガリバーランドの作り替えの意図。
