---
layout: tusbneo
title: "交易島・システム区画 (スポーン)：小さな仕掛け"
description: "交易島・システム区画 (スポーン)：小さな仕掛け"
---

<div class="crumb"><a href="index.html">トップ</a> &gt; 交易島・システム区画 (スポーン)：小さな仕掛け</div>

# 交易島・システム区画 (スポーン)：小さな仕掛け

チェーン 26 本・コマンド 42 個。

<ul class="toc"><li><a href="#c564">scoreboard</a></li><li><a href="#c562">scoreboard</a></li><li><a href="#c604">USBDimension 0〜99</a></li><li><a href="#c565">scoreboard</a></li><li><a href="#c563">scoreboard</a></li><li><a href="#c603">scoreboard</a></li><li><a href="#c573">tellraw・playsound</a></li><li><a href="#c567">playsound</a></li><li><a href="#c582">playsound</a></li><li><a href="#c578">playsound</a></li><li><a href="#c576">playsound</a></li><li><a href="#c568">playsound</a></li><li><a href="#c358">tp</a></li><li><a href="#c365">tp</a></li><li><a href="#c346">「*パンプキンパイひとつでWelcomeCre」</a></li><li><a href="#c380">「クリック」</a></li><li><a href="#c179">「=難易度= 人間を卒業されている方向けに作り」</a></li><li><a href="#c320">fill</a></li><li><a href="#c367">「=宣戦布告= それでは健闘を祈ります(￣^￣」</a></li><li><a href="#c443">fill</a></li><li><a href="#c555">「=アイサツ= TUSBNEOのダウンロードあ」</a></li><li><a href="#c354">summon</a></li><li><a href="#c180">空</a></li><li><a href="#c181">execute</a></li><li><a href="#c378">blockdata・clone</a></li><li><a href="#c382">playsound・setblock</a></li></ul>

<h2 id="c564">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1868, 4, -83)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s7.html#c562">scoreboard</a> <small>(-1868,4,-81)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set @p Level 50</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーの Level ＝ 50</li></ol>

<h2 id="c562">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1868, 4, -81)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s7.html#c564">scoreboard</a> <small>(-1868,4,-83)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set @p Job 3</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーの Job ＝ 3</li></ol>

<h2 id="c604">USBDimension 0〜99</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1868, 4, -79)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/give @a written_book 1 0 {title:&quot;GM本 =移動の書=&quot;,author:&quot;製作者用&quot;,HideFlags:63,pages:[&quot;{color:black,text:\&quot;=通常ﾃﾞｨﾒﾝｼﾞｮﾝ間=  \&quot;,extra:[{text:\&quot;SP \&quot;,bold:true,color:dark_aqua,hoverEvent:{action:show_text,value:\&quot;３秒間スペクテイターモードになる\&quot;},clickEvent:{action:run_command,value:\&quot;/scoreboard players set @p SkillLockFlag 100\&quot;}},{text:\&quot;↑ \&quot;,bold:true,color:dark_gray,hoverEvent:{action:show_text,value:\&quot;10ブロック上へ行く\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~10 ~\&quot;}},{text:\&quot;↓\\n\&quot;,bold:true,color:dark_gray,hoverEvent:{action:show_text,value:\&quot;10ブロック下へ行く\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~-10 ~\&quot;}},{text:\&quot;[ﾘｽﾎﾟｰﾝ地点設定]\&quot;,color:green,hoverEvent:{action:show_text,value:\&quot;今いる座標をﾘｽﾎﾟｰﾝ地点に設定する\&quot;},clickEvent:{action:run_command,value:\&quot;/spawnpoint\&quot;}},{text:\&quot; GM \&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;ゲームモードを変える\&quot;}},{text:\&quot;0\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;サバイバル\&quot;},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-S\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;gold\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 0\\\&quot;}}\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;1\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;クリエイティブ\&quot;,color:aqua},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-C\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;aqua\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 1\\\&quot;}}\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;2\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;アドベンチャー\&quot;,color:aqua},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-A\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;blue\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 2\\\&quot;}}\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;3\\n\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;スペクテイター\&quot;,color:aqua},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-SP\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;red\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 3\\\&quot;}}\&quot;}},{color:dark_red,text:\&quot;X回路区域\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;全システムの中枢\\n絶対破壊禁止区域\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -1910 14 -80 180 0\&quot;}},{text:\&quot;[方角変更] \&quot;,color:blue,hoverEvent:{action:show_text,value:\&quot;方角等を解析する際に\&quot;}},{text:\&quot;+Z\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;South方角:0\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 0 0\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;-X\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;West方角:90\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 90 0\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;-Z\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;North方角:180\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 180 0\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;+X\\n\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;East方角:270\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 270 0\&quot;}},{color:gray,text:\&quot;△チュートリアル島\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;最初に訪れる島\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -1906 113 -137 90 0\&quot;}},{color:gray,text:\&quot;△職業島\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;職業を決める旅立ちの島\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -1780 113 -137 -90 0\&quot;}},{color:dark_gray,text:\&quot;○通常世界\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;スカイブロックのメインワールド\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 0 5 2 -90 0\&quot;}},{color:dark_gray,text:\&quot;○交易島\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;多くの村人が住む島\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -59 15 19 270 0\&quot;}},{color:red,text:\&quot;△スキル設定所\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;スキルを設定する為の部屋\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -2725 89 -382 90 0\&quot;}},{color:dark_blue,text:\&quot;○地下世界\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;きのこ島から行ける\\n非常に暗い地下世界\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 882 21 -226 -45 0\&quot;}},{color:gold,text:\&quot;△ガリバーランド\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;自分の体が縮み\\n周りの物が大きく見える世界\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -40 70 755 -90 0\&quot;}},{color:green,text:\&quot;△テーブルマウンテン\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;とても大きな岩の中に出来た\\nアドベンチャーダンジョンマップ\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 24 19 -1829 180 0\&quot;}},{color:aqua,text:\&quot;△トカルトコルデ\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;旧文明の遺産が残る\\n極寒の土地\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1317 213 1561 0 0\&quot;}},{color:gray,text:\&quot;△クラウディア\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;雲の上に浮かぶ\\n天空の世界\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -2480 7 -140 -90 0\&quot;}}]}&quot;,&quot;{color:black,text:\&quot;=別ﾃﾞｨﾒﾝｼﾞｮﾝ間=\\n\\n\&quot;,extra:[{color:dark_blue,bold:true,text:\&quot;地下世界\\n\&quot;},{color:dark_blue,text:\&quot; ダンジョン\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地下世界最大のダンジョン\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1050 4 34 -90 0\&quot;}},{color:dark_blue,text:\&quot; 巨大キノコ\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;中に小さな集落のある\\nとても大きなキノコ\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1252 4 213 -90 0\&quot;}},{color:green,bold:true,text:\&quot;テーブルマウンテン\\n\&quot;},{color:green,text:\&quot; 麓\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;テーブルマウンテンへの入り口\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 24 5 -2154 180 0\&quot;}},{color:green,text:\&quot; 頂上\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;テーブルマウンテンの頂上\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 5 248 -2145 180 0\&quot;}},{color:aqua,bold:true,text:\&quot;トカルト\\n\&quot;},{color:aqua,text:\&quot; 氷鉄蟻塚\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;虫の巣食う採掘跡地\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1970 96 1560 180 0\&quot;}},{color:aqua,text:\&quot; ねじ巻きの村\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;洞窟に出来た大きな街\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1932 97 2400 0 0\&quot;}},{color:aqua,text:\&quot; 採掘所\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;貴重な資源が眠っている地\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 2400 240 1500 90 0\&quot;}},{color:aqua,text:\&quot; トカルト城\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;湖にそびえ立つ機械の城\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1350 70 2295 0 0\&quot;}}]}&quot;,&quot;{color:black,text:\&quot;=ﾈｻﾞｰ・ｴﾝﾄﾞ間=\\n\\n\&quot;,extra:[{color:gray,text:\&quot;○通常&gt;ネザーポータル\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地獄へと続くネザーポータル\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 36 47 7 0 0\&quot;}},{color:red,text:\&quot;▲ネザーアスレ\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地獄のアスレチック\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -302 23 879 -90 0\&quot;}},{color:red,text:\&quot;▲ネザーアスレ報酬地点\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;アスレクリア後に訪れる場所\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -513 139 803 90 0\&quot;}},{color:dark_red,text:\&quot;●ネザーダンジョン\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地獄の迷宮\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -1935 117.5 -66.5 -90 0\&quot;}},{color:dark_red,text:\&quot;●ネザーダンジョン 最深部\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;ボス部屋\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -1859.5 79 -53 0 0\&quot;}},{color:red,text:\&quot;●ネザー&gt;通常 ポータル\\n\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;通常世界帰還用\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] 0 30 -5 0 0\&quot;}},{color:gray,text:\&quot;○通常&gt;エンド ポータル\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;終焉へと続くエンドポータル\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 21.5 215 -40.5 0 0\&quot;}},{color:black,text:\&quot;▲ジ・エンド\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;最終ディメンジョン\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=100] 100 50 0 90 0\&quot;}},{color:black,text:\&quot;▲ジ・エンド 城\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;最終ダンジョン\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=100] -1183 70 9 90 0\&quot;}},{color:black,text:\&quot;▲エンド&gt;通常 ポータル\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;通常世界帰還用\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=100] -1378 198 9 -90 45\&quot;}}]}&quot;]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員にwritten_book×1<div class="mcpv">{\\\&quot;text\\\&quot;:\\\&quot;-S\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;gold\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 0\\\&quot;}}\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;1\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;クリエイティブ\&quot;,color:aqua},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-C\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;aqua\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 1\\\&quot;}}\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;2\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;アドベンチャー\&quot;,color:aqua},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-A\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;blue\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 2\\\&quot;}}\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;3\\n\&quot;,bold:true,color:black,hoverEvent:{action:show_text,value:\&quot;スペクテイター\&quot;,color:aqua},clickEvent:{action:run_command,value:\&quot;/tellraw @p {\\\&quot;text\\\&quot;:\\\&quot;-SP\\\&quot;,\\\&quot;color\\\&quot;:\\\&quot;red\\\&quot;,\\\&quot;clickEvent\\\&quot;:{\\\&quot;action\\\&quot;:\\\&quot;run_command\\\&quot;,\\\&quot;value\\\&quot;:\\\&quot;/gamemode 3\\\&quot;}}\&quot;}},{color:dark_red,text:\&quot;X回路区域\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;全システムの中枢\\n絶対破壊禁止区域\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -1910 14 -80 180 0\&quot;}},{text:\&quot;[方角変更] \&quot;,color:blue,hoverEvent:{action:show_text,value:\&quot;方角等を解析する際に\&quot;}},{text:\&quot;+Z\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;South方角:0\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 0 0\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;-X\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;West方角:90\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 90 0\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;-Z\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;North方角:180\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 180 0\&quot;}},{text:\&quot;/\&quot;,color:black},{text:\&quot;+X\\n\&quot;,color:dark_gray,bold:true,hoverEvent:{action:show_text,value:\&quot;East方角:270\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p ~ ~ ~ 270 0\&quot;}},{color:gray,text:\&quot;△チュートリアル島\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;最初に訪れる島\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -1906 113 -137 90 0\&quot;}},{color:gray,text:\&quot;△職業島\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;職業を決める旅立ちの島\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -1780 113 -137 -90 0\&quot;}},{color:dark_gray,text:\&quot;○通常世界\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;スカイブロックのメインワールド\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 0 5 2 -90 0\&quot;}},{color:dark_gray,text:\&quot;○交易島\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;多くの村人が住む島\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -59 15 19 270 0\&quot;}},{color:red,text:\&quot;△スキル設定所\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;スキルを設定する為の部屋\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -2725 89 -382 90 0\&quot;}},{color:dark_blue,text:\&quot;○地下世界\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;きのこ島から行ける\\n非常に暗い地下世界\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 882 21 -226 -45 0\&quot;}},{color:gold,text:\&quot;△ガリバーランド\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;自分の体が縮み\\n周りの物が大きく見える世界\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -40 70 755 -90 0\&quot;}},{color:green,text:\&quot;△テーブルマウンテン\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;とても大きな岩の中に出来た\\nアドベンチャーダンジョンマップ\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 24 19 -1829 180 0\&quot;}},{color:aqua,text:\&quot;△トカルトコルデ\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;旧文明の遺産が残る\\n極寒の土地\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1317 213 1561 0 0\&quot;}},{color:gray,text:\&quot;△クラウディア\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;雲の上に浮かぶ\\n天空の世界\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] -2480 7 -140 -90 0\&quot;}}]}&quot;,&quot;{color:black,text:\&quot;=別ﾃﾞｨﾒﾝｼﾞｮﾝ間=\\n\\n\&quot;,extra:[{color:dark_blue,bold:true,text:\&quot;地下世界\\n\&quot;},{color:dark_blue,text:\&quot; ダンジョン\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地下世界最大のダンジョン\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1050 4 34 -90 0\&quot;}},{color:dark_blue,text:\&quot; 巨大キノコ\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;中に小さな集落のある\\nとても大きなキノコ\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1252 4 213 -90 0\&quot;}},{color:green,bold:true,text:\&quot;テーブルマウンテン\\n\&quot;},{color:green,text:\&quot; 麓\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;テーブルマウンテンへの入り口\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 24 5 -2154 180 0\&quot;}},{color:green,text:\&quot; 頂上\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;テーブルマウンテンの頂上\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 5 248 -2145 180 0\&quot;}},{color:aqua,bold:true,text:\&quot;トカルト\\n\&quot;},{color:aqua,text:\&quot; 氷鉄蟻塚\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;虫の巣食う採掘跡地\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1970 96 1560 180 0\&quot;}},{color:aqua,text:\&quot; ねじ巻きの村\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;洞窟に出来た大きな街\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1932 97 2400 0 0\&quot;}},{color:aqua,text:\&quot; 採掘所\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;貴重な資源が眠っている地\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 2400 240 1500 90 0\&quot;}},{color:aqua,text:\&quot; トカルト城\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;湖にそびえ立つ機械の城\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 1350 70 2295 0 0\&quot;}}]}&quot;,&quot;{color:black,text:\&quot;=ﾈｻﾞｰ・ｴﾝﾄﾞ間=\\n\\n\&quot;,extra:[{color:gray,text:\&quot;○通常&gt;ネザーポータル\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地獄へと続くネザーポータル\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 36 47 7 0 0\&quot;}},{color:red,text:\&quot;▲ネザーアスレ\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地獄のアスレチック\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -302 23 879 -90 0\&quot;}},{color:red,text:\&quot;▲ネザーアスレ報酬地点\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;アスレクリア後に訪れる場所\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -513 139 803 90 0\&quot;}},{color:dark_red,text:\&quot;●ネザーダンジョン\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;地獄の迷宮\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -1935 117.5 -66.5 -90 0\&quot;}},{color:dark_red,text:\&quot;●ネザーダンジョン 最深部\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;ボス部屋\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] -1859.5 79 -53 0 0\&quot;}},{color:red,text:\&quot;●ネザー&gt;通常 ポータル\\n\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;通常世界帰還用\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension=-1] 0 30 -5 0 0\&quot;}},{color:gray,text:\&quot;○通常&gt;エンド ポータル\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;終焉へと続くエンドポータル\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=0,score_USBDimension=99] 21.5 215 -40.5 0 0\&quot;}},{color:black,text:\&quot;▲ジ・エンド\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;最終ディメンジョン\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=100] 100 50 0 90 0\&quot;}},{color:black,text:\&quot;▲ジ・エンド 城\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;最終ダンジョン\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=100] -1183 70 9 90 0\&quot;}},{color:black,text:\&quot;▲エンド&gt;通常 ポータル\\n\&quot;,hoverEvent:{action:show_text,value:\&quot;通常世界帰還用\&quot;},clickEvent:{action:run_command,value:\&quot;/tp @p[r=2,score_USBDimension_min=100] -1378 198 9 -90 45\&quot;}}]}&quot;]}</div></li></ol>

<h2 id="c565">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1868, 6, -83)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set @p MP 250</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーの MP ＝ 250</li></ol>

<h2 id="c563">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1868, 6, -81)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set @p MPMax 250</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーの MPMax ＝ 250</li></ol>

<h2 id="c603">scoreboard</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1868, 6, -79)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/scoreboard players set @p HPMax 10</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーの HPMax ＝ 10</li></ol>

<h2 id="c573">tellraw・playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1903, 6, -69)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>5個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tellraw @a {&quot;text&quot;:&quot;3&quot;,&quot;color&quot;:&quot;dark_red&quot;}</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @a {&quot;text&quot;:&quot;2&quot;,&quot;color&quot;:&quot;dark_red&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/tellraw @a {&quot;text&quot;:&quot;1&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;dark_red&quot;}</code></td></tr><tr><td>4</td><td></td><td><code>/playsound entity.tnt.primed master @a ~ ~ ~ 10 1.0</code></td></tr><tr><td>5</td><td></td><td><code>/particle largeexplode ~ ~ ~ 5 5 5 0 100 normal</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員に「3」と表示<div class="mcpv"><span class="mc-dark_red">3</span></div></li><li>プレイヤー全員に「2」と表示<div class="mcpv"><span class="mc-dark_red">2</span></div></li><li>プレイヤー全員に「1」と表示<div class="mcpv"><span class="mc-dark_red mc-bold">1</span></div></li><li>音 entity.tnt.primed を鳴らす</li><li>粒子 largeexplode</li></ol>

<h2 id="c567">playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1903, 7, -69)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound entity.villager.death master @a[r=20] ~ ~ ~ 1.0 0.7</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 entity.villager.death を鳴らす</li></ol>

<h2 id="c582">playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1903, 8, -69)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s7.html#c576">playsound</a> <small>(-1903,10,-69)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound entity.bobber.splash master @a ~ ~ ~ 1.0 1.0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 entity.bobber.splash を鳴らす</li></ol>

<h2 id="c578">playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1903, 9, -69)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>つながり</td><td>向きの先にある処理へ信号を渡す判定（コンパレーター等による推定）</td></tr><tr><td>呼び出し先</td><td><a href="cmd_s7.html#c568">playsound</a> <small>(-1903,11,-69)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound entity.slime.squish master @a[r=50] ~ ~ ~ 1.0 1.0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 entity.slime.squish を鳴らす</li></ol>

<h2 id="c576">playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1903, 10, -69)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s7.html#c582">playsound</a> <small>(-1903,8,-69)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound entity.bat.hurt master @a ~ ~ ~ 1.0 0.1</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 entity.bat.hurt を鳴らす</li></ol>

<h2 id="c568">playsound</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1903, 11, -69)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し元</td><td><a href="cmd_s7.html#c578">playsound</a> <small>(-1903,9,-69)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound entity.shulker.ambient master @a ~ ~ ~ 1.0 0.5</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 entity.shulker.ambient を鳴らす</li></ol>

<h2 id="c358">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 105, -137)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>tp @p[r=3] -1910.5 114 -136.5 90 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径3m以内）を-1910.5 114 -136.5へ移動</li></ol>

<h2 id="c365">tp</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1920, 105, -136)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>tp @p[r=3] -1910.5 114 -136.5 90 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（半径3m以内）を-1910.5 114 -136.5へ移動</li></ol>

<h2 id="c346">「*パンプキンパイひとつでWelcomeCre」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1934, 109, -139)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tellraw @p [&quot;&quot;,{&quot;text&quot;:&quot;*&quot;,&quot;color&quot;:&quot;dark_aqua&quot;},{&quot;text&quot;:&quot;\u30d1\u30f3\u30d7\u30ad\u30f3\u30d1\u30a4&quot;,&quot;color&quot;:&quot;gold&quot;},{&quot;text&quot;:&quot;\u3072\u3068\u3064\u3067&quot;,&quot;color&quot;:&quot;dark_aqua&quot;},{&quot;text&quot;:&quot;WelcomeCreeper&quot;,&quot;bold&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;\u306e\u518d\u53ec\u559a\u304c\u53ef\u80fd\u3067\u3059\u3002&quot;,&quot;color&quot;:&quot;dark_aqua&quot;}]</code></td></tr><tr><td>2</td><td></td><td><code>/clear @p minecraft:pumpkin_pie -1 1</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/summon Creeper ~ ~4 ~-1 {CustomName:&quot;welcome creeper&quot;,CustomNameVisible:1,DeathLootTable:&quot;empty&quot;,UUIDLeast:neoL,UUIDMost:nemoL,ExplosionRadius:0,PersistenceRequired:1,Glowing:1b,ActiveEffects:[{Id:26,Amplifier:0,Duration:120000}],ArmorItems:[{},{},{},{id:iron_helmet,Count:1}],ArmorDropChances:[0.085F,0.085F,0.085F,0.0F],Attributes:[{Name:generic.movementSpeed,Base:0},{Name:generic.knockbackResistance,Base:1}],Health:0.5f,Passengers:[{id:&quot;FallingSand&quot;,CustomName:&quot;§a§lWelcomeCreeper!!&quot;,CustomNameVisible:1,Tags:[&quot;TypeChecked&quot;],Block:command_block,Data:0,TileEntityData:{Command:summon FallingSand ~ ~1 ~ {Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~ ~ ~ ~12 ~ air,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FallingSand ~ ~1 ~ {Block:command_block,Data:1,Time:1,DropItem:0,TileEntityData:{Command:summon FallingSand ~ ~-1 ~ {Block:chain_command_block,Time:1,DropItem:0,TileEntityData:{Command:setblock ~ ~1 ~ air,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:setblock ~ ~-2 ~ command_block 0 replace {Command:null},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill -1934 110 -137 -1944 110 -136 minecraft:wool 14,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill -1938 110 -138 -1938 114 -135 minecraft:glowstone,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:title @a[r=500] title [&quot;&quot;,{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;||&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot; &quot;},{&quot;text&quot;:&quot;!! &quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true},{&quot;text&quot;:&quot;W&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot;E&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;light_purple&quot;},{&quot;text&quot;:&quot;L&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;aqua&quot;},{&quot;text&quot;:&quot;C&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_blue&quot;},{&quot;text&quot;:&quot;O&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;blue&quot;},{&quot;text&quot;:&quot;M&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;yellow&quot;},{&quot;text&quot;:&quot;E&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;gold&quot;},{&quot;text&quot;:&quot; !!&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true},{&quot;text&quot;:&quot; &quot;,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;||&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;}],auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:title @a[r=500] subtitle [&quot;&quot;,{&quot;text&quot;:&quot; to &quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;TUSB&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot; NEO &quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;green&quot;}],auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill -1938 111 -136 -1938 113 -137 minecraft:end_gateway 0 replace {ExitPortal:{X:-1739,Y:107,Z:-137},ExactTeleport:1b,Age:-9223372036854775808L},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:particle witchMagic -1938 111 -135 2 5 2 0.5 500 force,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FallingSand ~ ~1 ~ {Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:playsound minecraft:block.portal.travel master @a,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FireworksRocketEntity -1940 85 -131 {LifeTime:40,FireworksItem:{id:fireworks,Count:1,tag:{Fireworks:{Explosions:[{Type:1,Trail:1,Colors:[33743532],FadeColors:[15435844]}],Flight:1}}}},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FireworksRocketEntity -1940 85 -140 {LifeTime:40,FireworksItem:{id:fireworks,Count:1,tag:{Fireworks:{Explosions:[{Type:1,Trail:1,Colors:[22143532],FadeColors:[15435844]}],Flight:1}}}},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FireworksRocketEntity -1950 90 -137 {LifeTime:40,FireworksItem:{id:fireworks,Count:1,tag:{Fireworks:{Explosions:[{Type:3,Trail:1,Colors:[11743532],FadeColors:[15435844]}],Flight:1}}}},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:/tellraw @a [&quot;&quot;,{&quot;text&quot;:&quot;\u3053\u306e\u4e8c\u6b21\u5275\u4f5c\u306f\u9593\u9055\u3048\u306a\u304f&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;TUSB\u3092\u611b\u3059\u308b\u8005&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;yellow&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u306e\u305f\u3081\u306eMAP\u3067\u3059&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\n&quot;,&quot;bold&quot;:true,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u9a5a\u304d!\u6226\u3044!!\u6b7b\u306b!!!&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;gold&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\n&quot;,&quot;bold&quot;:true,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u4e0d\u6b63\u3068\u72e1\u733e\u306e\u30ae\u30ea\u30ae\u30ea\u306f\u6b7b\u5b88\u3057\u3066\u3001\u5927\u3044\u306b\u697d\u3057\u3080\u3068\u3044\u3044\u3067\u3057\u3087\u3046\uff01&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\n&quot;,&quot;bold&quot;:true,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;TUSB NEO&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u306e\u958b\u6226\u3092\u3053\u3053\u306b\u5ba3\u8a00\u3057\u307e\u3059\uff01\uff01&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}}],auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:null,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~ ~ ~ ~-2 ~ air,auto:1}}]}]}]}]}]}]},auto:1}}]}]}]}]}]}]}]}]}},Passengers:[{id:FallingSand,Block:chain_command_block,Data:9,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~2 ~ ~ ~-2 ~ air,auto:1},Passengers:[{id:FallingSand,Block:chain_command_block,Data:1,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~1 ~ ~ ~-4 ~ air,auto:1},Passengers:[{id:FallingSand,Block:command_block,Data:1,Time:1,DropItem:0,TileEntityData:{Command:blockdata ~ ~-3 ~ {auto:1},auto:1}}]}]}]},auto:1}}]},auto:1},Time:-2147483376,DropItem:0}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤーに「*パンプキンパイひとつでWelcomeCreeperの再召喚が可能です。」と表示<div class="mcpv"><span class="mc-dark_aqua">*</span><span class="mc-gold">パンプキンパイ</span><span class="mc-dark_aqua">ひとつで</span><span class="mc-green mc-bold">WelcomeCreeper</span><span class="mc-dark_aqua">の再召喚が可能です。</span></div></li><li>最寄りのプレイヤーの持ち物からpumpkin_pieを消す</li><li><b>（前が成功した時だけ）</b>Creeperを~ ~4 ~-1に出す（名前「welcome creeper」）<div class="mcpv">[&quot;&quot;,{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;||&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot; &quot;},{&quot;text&quot;:&quot;!! &quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true},{&quot;text&quot;:&quot;W&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;red&quot;},{&quot;text&quot;:&quot;E&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;light_purple&quot;},{&quot;text&quot;:&quot;L&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;aqua&quot;},{&quot;text&quot;:&quot;C&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_blue&quot;},{&quot;text&quot;:&quot;O&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;blue&quot;},{&quot;text&quot;:&quot;M&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;yellow&quot;},{&quot;text&quot;:&quot;E&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;gold&quot;},{&quot;text&quot;:&quot; !!&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true},{&quot;text&quot;:&quot; &quot;,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;||&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot;|&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;obfuscated&quot;:true,&quot;color&quot;:&quot;green&quot;}],auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:title @a[r=500] subtitle [&quot;&quot;,{&quot;text&quot;:&quot; to &quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;green&quot;},{&quot;text&quot;:&quot;TUSB&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;dark_green&quot;},{&quot;text&quot;:&quot; NEO &quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;green&quot;}],auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill -1938 111 -136 -1938 113 -137 minecraft:end_gateway 0 replace {ExitPortal:{X:-1739,Y:107,Z:-137},ExactTeleport:1b,Age:-9223372036854775808L},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:particle witchMagic -1938 111 -135 2 5 2 0.5 500 force,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FallingSand ~ ~1 ~ {Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:playsound minecraft:block.portal.travel master @a,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FireworksRocketEntity -1940 85 -131 {LifeTime:40,FireworksItem:{id:fireworks,Count:1,tag:{Fireworks:{Explosions:[{Type:1,Trail:1,Colors:[33743532],FadeColors:[15435844]}],Flight:1}}}},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FireworksRocketEntity -1940 85 -140 {LifeTime:40,FireworksItem:{id:fireworks,Count:1,tag:{Fireworks:{Explosions:[{Type:1,Trail:1,Colors:[22143532],FadeColors:[15435844]}],Flight:1}}}},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:summon FireworksRocketEntity -1950 90 -137 {LifeTime:40,FireworksItem:{id:fireworks,Count:1,tag:{Fireworks:{Explosions:[{Type:3,Trail:1,Colors:[11743532],FadeColors:[15435844]}],Flight:1}}}},auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:/tellraw @a [&quot;&quot;,{&quot;text&quot;:&quot;\u3053\u306e\u4e8c\u6b21\u5275\u4f5c\u306f\u9593\u9055\u3048\u306a\u304f&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;TUSB\u3092\u611b\u3059\u308b\u8005&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;yellow&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u306e\u305f\u3081\u306eMAP\u3067\u3059&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\n&quot;,&quot;bold&quot;:true,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u9a5a\u304d!\u6226\u3044!!\u6b7b\u306b!!!&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;gold&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\n&quot;,&quot;bold&quot;:true,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u4e0d\u6b63\u3068\u72e1\u733e\u306e\u30ae\u30ea\u30ae\u30ea\u306f\u6b7b\u5b88\u3057\u3066\u3001\u5927\u3044\u306b\u697d\u3057\u3080\u3068\u3044\u3044\u3067\u3057\u3087\u3046\uff01&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\n&quot;,&quot;bold&quot;:true,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;TUSB NEO&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}},{&quot;text&quot;:&quot;\u306e\u958b\u6226\u3092\u3053\u3053\u306b\u5ba3\u8a00\u3057\u307e\u3059\uff01\uff01&quot;,&quot;bold&quot;:true,&quot;italic&quot;:true,&quot;color&quot;:&quot;dark_green&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;},&quot;hoverEvent&quot;:{&quot;action&quot;:&quot;show_text&quot;,&quot;value&quot;:&quot;TUSB NEO\u306eDiscord\u3067\u3059\u3002\u305c\u3072\u30af\u30ea\u30c3\u30af\u3057\u3066\u306d&lt;3&quot;}}],auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:null,auto:1},Passengers:[{id:FallingSand,Block:command_block,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~ ~ ~ ~-2 ~ air,auto:1}}]}]}]}]}]}]},auto:1}}]}]}]}]}]}]}]}]}},Passengers:[{id:FallingSand,Block:chain_command_block,Data:9,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~2 ~ ~ ~-2 ~ air,auto:1},Passengers:[{id:FallingSand,Block:chain_command_block,Data:1,Time:1,DropItem:0,TileEntityData:{Command:fill ~ ~1 ~ ~ ~-4 ~ air,auto:1},Passengers:[{id:FallingSand,Block:command_block,Data:1,Time:1,DropItem:0,TileEntityData:{Command:blockdata ~ ~-3 ~ {auto:1},auto:1}}]}]}]},auto:1}}]},auto:1},Time:-2147483376,DropItem:0}]}</div></li></ol>

<h2 id="c380">「クリック」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1904, 109, -133)</td></tr><tr><td>先頭</td><td>インパルス・常に動く（auto）</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/tellraw @a[r=20] {&quot;text&quot;:&quot;\u30af\u30ea\u30c3\u30af&quot;,&quot;bold&quot;:true,&quot;underlined&quot;:true,&quot;color&quot;:&quot;light_purple&quot;,&quot;clickEvent&quot;:{&quot;action&quot;:&quot;open_url&quot;,&quot;value&quot;:&quot;https://discord.gg/ax2HpwXmjx&quot;}}</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/setblock ~ ~2 ~ minecraft:lapis_block 0</code></td></tr><tr><td>3</td><td>条件付き </td><td><code>/playsound minecraft:record.13 record @a[r=30] ~ ~ ~ 10 1 0.3</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>プレイヤー全員（半径20m以内）に「クリック」と表示<div class="mcpv"><span class="mc-light_purple mc-bold mc-underlined">クリック</span></div></li><li><b>（前が成功した時だけ）</b>~ ~2 ~にlapis_blockを置く</li><li><b>（前が成功した時だけ）</b>音 minecraft:record.13 を鳴らす</li></ol>

<h2 id="c179">「=難易度= 人間を卒業されている方向けに作り」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1896, 110, -183)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound minecraft:entity.firework.large_blast master @p</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @p {&quot;text&quot;:&quot;=\u96e3\u6613\u5ea6=\n\u4eba\u9593\u3092\u5352\u696d\u3055\u308c\u3066\u3044\u308b\u65b9\u5411\u3051\u306b\u4f5c\u308a\u307e\u3057\u305f\u304c\u3001\u672c\u5bb6\u3068\u304b\u3051\u96e2\u308c\u305f\u96e3\u6613\u5ea6\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002\u3057\u304b\u3057\u3001\u3061\u3087\u3063\u3068\u3057\u305f\u6a5f\u8ee2\u304c\u5fc5\u8981\u306b\u306a\u308b\u3068\u601d\u3044\u307e\u3059\u3002\u8a70\u307e\u3063\u305f\u3089\u300c\u5148\u99c6\u8005\u306e\u304b\u304d\u304a\u304d\u300d\u3092\u3054\u89a7\u304f\u3060\u3055\u3044(´\u30fb\u03c9\u30fb`)&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/fill -1895 113 -112 -1897 113 -112 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 minecraft:entity.firework.large_blast を鳴らす</li><li>最寄りのプレイヤーに「=難易度=
人間を卒業されている方向けに作りましたが、本家とかけ離れた難易度ではありません。しかし、ちょっとした機転が必要になると思います。詰まったら「先駆者のかきおき」をご覧ください(´・ω・`)」と表示<div class="mcpv">=難易度=<br>人間を卒業されている方向けに作りましたが、本家とかけ離れた難易度ではありません。しかし、ちょっとした機転が必要になると思います。詰まったら「先駆者のかきおき」をご覧ください(´・ω・`)</div></li><li>-1895 113 -112〜-1897 113 -112をairで埋める</li></ol>

<h2 id="c320">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1898, 110, -160)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -1895 113 -161 -1897 113 -161 minecraft:end_gateway 0 replace {ExitPortal:{X:-1910,Y:114,Z:-136},ExactTeleport:1b,Age:-9223372036854775808L}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-1895 113 -161〜-1897 113 -161をend_gatewayで埋める（{ExitPortal:{X:-1910,Y:114,Z:-136},ExactTeleport:1b,Age:-9223372036854775808L}だけ）</li></ol>

<h2 id="c367">「=宣戦布告= それでは健闘を祈ります(￣^￣」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1905, 110, -133)</td></tr><tr><td>先頭</td><td>チェーン・先頭がチェーン（前のブロックが無い・または別の向きから繋がる）</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>チェーン</td><td><code>/playsound minecraft:entity.firework.large_blast master @p</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @p {&quot;text&quot;:&quot;=\u5ba3\u6226\u5e03\u544a=\n\u305d\u308c\u3067\u306f\u5065\u95d8\u3092\u7948\u308a\u307e\u3059(\uffe3^\uffe3)\u309e&quot;}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 minecraft:entity.firework.large_blast を鳴らす</li><li>最寄りのプレイヤーに「=宣戦布告=
それでは健闘を祈ります(￣^￣)ゞ」と表示<div class="mcpv">=宣戦布告=<br>それでは健闘を祈ります(￣^￣)ゞ</div></li></ol>

<h2 id="c443">fill</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1894, 110, -113)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/fill -1895 113 -112 -1897 113 -112 minecraft:end_gateway</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-1895 113 -112〜-1897 113 -112をend_gatewayで埋める</li></ol>

<h2 id="c555">「=アイサツ= TUSBNEOのダウンロードあ」</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1896, 110, -90)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound minecraft:entity.firework.large_blast master @p</code></td></tr><tr><td>2</td><td></td><td><code>/tellraw @p {&quot;text&quot;:&quot;=\u30a2\u30a4\u30b5\u30c4=\nTUSBNEO\u306e\u30c0\u30a6\u30f3\u30ed\u30fc\u30c9\u3042\u308a\u304c\u3068\u3046\u3054\u3056\u3044\u307e\u3059\u3002\u3053\u306e\u30de\u30c3\u30d7\u306fTUSB\u306e\u826f\u3055\u3092\u640d\u306a\u308f\u306a\u3044\u307e\u307e\u3001\u65e2\u30d7\u30ec\u30a4\u8005\u306b\u3082\u3046\u4e00\u5ea6\u521d\u898b\u306e\u611f\u899a\u3067TUSB\u3092\u697d\u3057\u3081\u308b\u3088\u3046\u306b\u4f5c\u308a\u307e\u3057\u305fOwO\u2669\u2669&quot;}</code></td></tr><tr><td>3</td><td></td><td><code>/fill -1895 113 -161 -1897 113 -161 minecraft:air</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 minecraft:entity.firework.large_blast を鳴らす</li><li>最寄りのプレイヤーに「=アイサツ=
TUSBNEOのダウンロードありがとうございます。このマップはTUSBの良さを損なわないまま、既プレイ者にもう一度初見の感覚でTUSBを楽しめるように作りましたOwO♩♩」と表示<div class="mcpv">=アイサツ=<br>TUSBNEOのダウンロードありがとうございます。このマップはTUSBの良さを損なわないまま、既プレイ者にもう一度初見の感覚でTUSBを楽しめるように作りましたOwO♩♩</div></li><li>-1895 113 -161〜-1897 113 -161をairで埋める</li></ol>

<h2 id="c354">summon</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1919, 111, -135)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/summon ArmorStand ~ ~-1 ~ {UUIDLeast:neoL,UUIDMost:nemoL,NoGravity:1b,Invisible:1,Invulnerable:1,Passengers:[{id:&quot;FallingSand&quot;,CustomName:&quot;甘えを許さないマン&quot;,Block:packed_ice,Data:0,Time: -2147483376,DropItem:0}]}</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>ArmorStandを~ ~-1 ~に出す（名前「甘えを許さないマン」）</li></ol>

<h2 id="c180">空</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1885, 115, -188)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code></code></td></tr></tbody></table></div>

<h2 id="c181">execute</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1886, 115, -187)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>1個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g3.html#c453">summon・clone</a> <small>(-1915,6,-98)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/execute @p[rm=0] -1915 6 -98 detect ~ ~ ~ minecraft:command_block -1 /clone ~ ~ ~ ~ ~ ~ ~ ~ ~ filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>最寄りのプレイヤー（0m以上離れた）の位置（-1915 6 -98）で、~ ~ ~がcommand_blockなら：~ ~ ~〜~ ~ ~を~ ~ ~へ写す</li></ol>

<h2 id="c378">blockdata・clone</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1896, 117, -138)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>3個</td></tr><tr><td>呼び出し先</td><td><a href="cmd_g0_r0.html#c93">クロックOFF</a> <small>(-1870,4,-195)</small></td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/blockdata -1884 11 -200 {auto:true}</code></td></tr><tr><td>2</td><td></td><td><code>/blockdata -1901 4 -192 {auto:true}</code></td></tr><tr><td>3</td><td></td><td><code>/clone -1870 4 -195 -1870 4 -195 -1870 4 -195 filtered force minecraft:command_block</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>-1884 11 -200のブロックのデータを {auto:true} にする</li><li>-1901 4 -192のブロックのデータを {auto:true} にする</li><li>-1870 4 -195〜-1870 4 -195を-1870 4 -195へ写す</li></ol>

<h2 id="c382">playsound・setblock</h2>

<div class="tw"><table class="kv"><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>位置</td><td>overworld (-1873, 162, -136)</td></tr><tr><td>先頭</td><td>インパルス・レッドストーン信号で動く</td></tr><tr><td>長さ</td><td>2個</td></tr></tbody></table></div>

### コマンド

<div class="tw"><table class="cmd"><thead><tr><th>No.</th><th>種類</th><th>コマンド</th></tr></thead><tbody><tr><td>1</td><td>インパルス</td><td><code>/playsound record.13 master @a[r=100] ~ ~ ~ 8 1 0.1</code></td></tr><tr><td>2</td><td>条件付き </td><td><code>/setblock -1873 161 -136 minecraft:lapis_block 0</code></td></tr></tbody></table></div>

### 詳細（自動の読み下し）

<ol class="det"><li>音 record.13 を鳴らす</li><li><b>（前が成功した時だけ）</b>-1873 161 -136にlapis_blockを置く</li></ol>

<p class="note foot">データはワールドとデータパックの自動解析による。推定を含む値には（推定）と書いた。</p>
