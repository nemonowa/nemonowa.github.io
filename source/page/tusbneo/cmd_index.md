---
layout: tusbneo
title: "コマンド解析"
description: "コマンドブロックの連なり・呼び出し関係・スコアの一覧"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; コマンド解析</div>

# コマンド解析

<div class="box">ワールド内のコマンドブロック 8,333 個を、向きをたどって 1,970 本の連なり（チェーン）に組み、レッドストーンブロックの設置・<code>blockdata {auto:1b}</code>・<code>clone</code> から呼び出し関係（1,187 本）を求めた。「詳細」はコマンドを機械的に読み下したもので、意味の解説ではない。</div>

「親クロック」は自分自身を毎tick置き直して動き続けるチェーン。番号つきのページは、親クロックが直接呼ぶ処理ごとに、そこから先で呼ばれる処理をまとめたもの。

## 交易島・システム区画 (スポーン)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g0_m.html">親クロック</a></td><td>18</td><td>18</td></tr><tr><td><a href="cmd_g0_0.html">毎tick実行するコマンド群1（セルフクロック）</a></td><td>32</td><td>674</td></tr><tr><td><a href="cmd_g0_1.html">毎tick実行するコマンド群2（「まもる君「それは(&#x27;ω&#x27;乂)ﾀﾞﾒｰ!!」 」）</a></td><td>30</td><td>662</td></tr><tr><td><a href="cmd_g0_2.html">毎tick実行するコマンド群3（ベッド処理）</a></td><td>13</td><td>258</td></tr><tr><td><a href="cmd_g0_3.html">毎tick実行するコマンド群4（ベッド処理）</a></td><td>1</td><td>8</td></tr><tr><td><a href="cmd_g0_4.html">毎tick実行するコマンド群5（execute・scoreboard）</a></td><td>4</td><td>61</td></tr><tr><td><a href="cmd_g0_5.html">毎tick実行するコマンド群6（scoreboard・execute）</a></td><td>7</td><td>93</td></tr><tr><td><a href="cmd_g0_6.html">毎tick実行するコマンド群7（忍者スキル（CurrentMode 2220〜2229））</a></td><td>1</td><td>39</td></tr><tr><td><a href="cmd_g0_7.html">毎tick実行するコマンド群8（「スキルを設定していなかった！」）</a></td><td>2</td><td>50</td></tr><tr><td><a href="cmd_g0_8.html">毎tick実行するコマンド群9（「エナジーセーブの効果が切れた。」）</a></td><td>16</td><td>347</td></tr><tr><td><a href="cmd_g0_9.html">毎tick実行するコマンド群10（剣士スキル（ActivatedSkill 1000〜1199））</a></td><td>21</td><td>228</td></tr><tr><td><a href="cmd_g0_10.html">毎tick実行するコマンド群11（狩人スキル（ActivatedSkill 3000〜3199））</a></td><td>23</td><td>214</td></tr><tr><td><a href="cmd_g0_11.html">毎tick実行するコマンド群12（黒魔道士スキル（ActivatedSkill 5000〜5199））</a></td><td>46</td><td>465</td></tr><tr><td><a href="cmd_g0_12.html">毎tick実行するコマンド群13（MWC更新）</a></td><td>3</td><td>39</td></tr><tr><td><a href="cmd_g0_13.html">毎tick実行するコマンド群14（忍者スキル（ActivatedSkill 2200〜2209））</a></td><td>12</td><td>176</td></tr><tr><td><a href="cmd_g0_14.html">毎tick実行するコマンド群15（ディア）</a></td><td>6</td><td>113</td></tr><tr><td><a href="cmd_g0_15.html">毎tick実行するコマンド群16（「*深淵様「..............来タカ」）</a></td><td>4</td><td>185</td></tr><tr><td><a href="cmd_g0_16.html">毎tick実行するコマンド群17（「まもる君「それは(&#x27;ω&#x27;乂)ﾀﾞﾒｰ!!」 」）</a></td><td>1</td><td>61</td></tr><tr><td><a href="cmd_g0_17.html">毎tick実行するコマンド群18（スキル名表示呼び出し）</a></td><td>9</td><td>200</td></tr><tr><td><a href="cmd_g0_18.html">毎tick実行するコマンド群19（メインクロック）</a></td><td>4</td><td>57</td></tr><tr><td><a href="cmd_g0_r0.html">その他の処理（Z -203〜-193）</a></td><td>30</td><td>101</td></tr><tr><td><a href="cmd_g0_r1.html">その他の処理（Z -193〜-175）</a></td><td>30</td><td>284</td></tr><tr><td><a href="cmd_g0_r2.html">その他の処理（Z -175〜-152）</a></td><td>30</td><td>311</td></tr><tr><td><a href="cmd_g0_r3.html">その他の処理（Z -152〜-137）</a></td><td>30</td><td>299</td></tr><tr><td><a href="cmd_g0_r4.html">その他の処理（Z -134〜-117）</a></td><td>14</td><td>127</td></tr><tr><td><a href="cmd_g3.html">装置4（summon・clone）</a></td><td>112</td><td>253</td></tr><tr><td><a href="cmd_g19.html">装置20（entitydata）</a></td><td>31</td><td>31</td></tr><tr><td><a href="cmd_s7.html">小さな仕掛け</a></td><td>26</td><td>42</td></tr></tbody></table></div>

## クラウディア (Cloudia)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g2.html">装置3（clone）</a></td><td>196</td><td>346</td></tr><tr><td><a href="cmd_g5.html">装置6（「既に借りていたようだ…。」）</a></td><td>21</td><td>88</td></tr><tr><td><a href="cmd_g10.html">装置11（「エンダーチェスト内を含む、アイテム持ち込み禁」）</a></td><td>17</td><td>48</td></tr><tr><td><a href="cmd_g21.html">装置22（setblock）</a></td><td>12</td><td>27</td></tr><tr><td><a href="cmd_s1.html">小さな仕掛け</a></td><td>109</td><td>185</td></tr></tbody></table></div>

## 区画外

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g1.html">装置2（summon）</a></td><td>48</td><td>434</td></tr><tr><td><a href="cmd_g8.html">装置9（summon）</a></td><td>53</td><td>54</td></tr><tr><td><a href="cmd_g11.html">装置12（空）</a></td><td>34</td><td>48</td></tr><tr><td><a href="cmd_g12.html">装置13（summon・fill）</a></td><td>38</td><td>48</td></tr><tr><td><a href="cmd_g13.html">装置14（summon・fill）</a></td><td>40</td><td>48</td></tr><tr><td><a href="cmd_g14.html">装置15（空）</a></td><td>36</td><td>43</td></tr><tr><td><a href="cmd_g15.html">装置16（setblock）</a></td><td>15</td><td>36</td></tr><tr><td><a href="cmd_g18.html">装置19（空）</a></td><td>32</td><td>32</td></tr><tr><td><a href="cmd_g20.html">装置21（give・execute）</a></td><td>3</td><td>27</td></tr><tr><td><a href="cmd_g30.html">装置31（execute・kill）</a></td><td>3</td><td>22</td></tr><tr><td><a href="cmd_s8.html">小さな仕掛け</a></td><td>35</td><td>65</td></tr></tbody></table></div>

## ネザー

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g22.html">装置23（summon）</a></td><td>6</td><td>27</td></tr><tr><td><a href="cmd_g25.html">装置26（clone）</a></td><td>13</td><td>24</td></tr><tr><td><a href="cmd_g26.html">装置27（execute・fill）</a></td><td>9</td><td>24</td></tr><tr><td><a href="cmd_g27.html">装置28（entitydata）</a></td><td>8</td><td>24</td></tr><tr><td><a href="cmd_g29.html">装置30（execute・say）</a></td><td>9</td><td>23</td></tr><tr><td><a href="cmd_g32.html">装置33（blockdata）</a></td><td>7</td><td>20</td></tr><tr><td><a href="cmd_g33.html">装置34（「装置が動きだした。」）</a></td><td>5</td><td>20</td></tr><tr><td><a href="cmd_g34.html">装置35（fill）</a></td><td>7</td><td>17</td></tr><tr><td><a href="cmd_s5.html">小さな仕掛け</a></td><td>129</td><td>240</td></tr></tbody></table></div>

## 地下世界 (Underworld)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g4.html">装置5（give）</a></td><td>69</td><td>140</td></tr><tr><td><a href="cmd_g9.html">装置10（testforblocks・clone）</a></td><td>23</td><td>53</td></tr><tr><td><a href="cmd_g37.html">装置38（コマンドブロック1）</a></td><td>6</td><td>15</td></tr><tr><td><a href="cmd_s9.html">小さな仕掛け</a></td><td>38</td><td>48</td></tr></tbody></table></div>

## 異常世界 (Skylands)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g17.html">装置18（空）</a></td><td>32</td><td>33</td></tr><tr><td><a href="cmd_g23.html">装置24（playsound）</a></td><td>5</td><td>25</td></tr><tr><td><a href="cmd_s12.html">小さな仕掛け</a></td><td>40</td><td>93</td></tr></tbody></table></div>

## 悪夢世界 (DevilWorld)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g7.html">装置8（「GameMaster:さぁ、ダンスパーティー」）</a></td><td>24</td><td>58</td></tr><tr><td><a href="cmd_g24.html">装置25（clone）</a></td><td>8</td><td>25</td></tr><tr><td><a href="cmd_s11.html">小さな仕掛け</a></td><td>40</td><td>92</td></tr></tbody></table></div>

## 亜空間・VIP (Apocalypsis)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g6.html">装置7（setblock・testforblock）</a></td><td>5</td><td>85</td></tr><tr><td><a href="cmd_g28.html">装置29（空）</a></td><td>9</td><td>23</td></tr><tr><td><a href="cmd_g31.html">装置32（§e§l上級商人会合招待状）</a></td><td>4</td><td>21</td></tr><tr><td><a href="cmd_s6.html">小さな仕掛け</a></td><td>31</td><td>58</td></tr></tbody></table></div>

## トカルトコルデ (IceSheetFloat)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g35.html">装置36（setblock）</a></td><td>4</td><td>16</td></tr><tr><td><a href="cmd_s4.html">小さな仕掛け</a></td><td>44</td><td>49</td></tr></tbody></table></div>

## ジ・エンド

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_g16.html">装置17（空）</a></td><td>29</td><td>34</td></tr><tr><td><a href="cmd_g36.html">装置37（summon・clone）</a></td><td>5</td><td>16</td></tr><tr><td><a href="cmd_s2.html">小さな仕掛け</a></td><td>12</td><td>19</td></tr></tbody></table></div>

## テーブルマウンテン

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_s3.html">小さな仕掛け</a></td><td>44</td><td>63</td></tr></tbody></table></div>

## 大図書館 (Library)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_s10.html">小さな仕掛け</a></td><td>36</td><td>99</td></tr></tbody></table></div>

## 羊毛世界 (Wool)

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_s13.html">小さな仕掛け</a></td><td>13</td><td>43</td></tr></tbody></table></div>

## ガリバーランド

<div class="tw"><table class="sortable"><thead><tr><th>ページ</th><th>チェーン</th><th>コマンド</th></tr></thead><tbody><tr><td><a href="cmd_s0.html">小さな仕掛け</a></td><td>8</td><td>28</td></tr></tbody></table></div>

## データ類

<ul><li><a href="cmd_objectives.html">スコア（objective）一覧</a></li><li><a href="cmd_tags.html">タグ一覧</a></li></ul>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
