---
layout: article
color: "#3FBF3F"
subtitle: "§8= §e10年§8の§aコマンド§8の§b変遷§8 ="
title: "Minecraftコマンド一覧 | 1.10.2 vs 最新(26.2)"
description: "1.10.2(2016年6月)時点で存在した全コマンドと、26.2(2026年6月)時点で存在する全コマンドを突き合わせました。"
heading: "Minecraftコマンド一覧比較:1.10.2 → 最新(26.2)"
crumb: "NEXUS ／ 記録 ／ Minecraft"
author: nemo
date: 2026-09-03
tags: ["Minecraft", "コマンド"]
---

1.10.2(2016年6月)時点で存在した全コマンドと、26.2(2026年6月)時点で存在する全コマンドを突き合わせました。

各コマンドの導入バージョンはMinecraft Wikiの各コマンドページ「History」節を個別に確認して記載しています。

1.10.2 時点:約45コマンド／26.2 時点:約70コマンド／出典: minecraft.wiki

- <span class="mc-green mc-bold">現役</span>：両方に存在する
- <span class="mc-yellow mc-bold">新規</span>：1.10.2 より後に追加された
- <span class="mc-red mc-bold">削除</span>：1.10.2 にはあったが、今は削除・統合された

<div class="note" markdown="1">

**この一覧の使い方:** 「両方に存在」のコマンドは基本構文が変わっていても名前は残っているため要注意で移行を。「削除/統合」のコマンドは1.10.2ベースのデータパックやコマンドブロックで確実に動かなくなるため、最優先で置き換えが必要です(例:`/blockdata` `/entitydata` → `/data`、`/replaceitem` → `/item replace`、`/achievement` → `/advancement`)。

</div>

## 1.10.2 時点で存在したコマンド一覧 <small>(1.10.2, 2016年6月)</small>

導入バージョンが判明しているものは記載。「初期〜」は正確な導入版が特定できなかったベータ/アルファ期からの古参コマンドです。

| コマンド | 導入バージョン | 26.2での状態 |
|---|---|---|
| `/help` | 初期(Alpha)〜 | <span class="mc-green mc-bold">現役</span> |
| `/kill` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/list` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/me` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/say` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/tell(/msg・/w)` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/kick` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/ban` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/ban-ip` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/banlist` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/pardon` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/pardon-ip` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/op` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/deop` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/whitelist` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/stop` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/save-all` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/save-off` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/save-on` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/seed` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/time` | 初期〜 | <span class="mc-green mc-bold">現役(26.1でディメンション単位に仕様変更)</span> |
| `/toggledownfall` | 初期〜 | <span class="mc-red mc-bold">削除(/weatherに統合)</span> |
| `/weather` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/gamemode` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/defaultgamemode` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/difficulty` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/give` | 初期〜 | <span class="mc-green mc-bold">現役(アイテムコンポーネント構文に変更)</span> |
| `/xp(experience)` | 初期〜 | <span class="mc-green mc-bold">現役(/experience統一)</span> |
| `/tp` | 初期〜(1.10で座標範囲拡張) | <span class="mc-green mc-bold">現役(/teleportのエイリアス)</span> |
| `/teleport` | 1.10 | <span class="mc-green mc-bold">現役</span> |
| `/setworldspawn` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/spawnpoint` | 初期〜 | <span class="mc-green mc-bold">現役</span> |
| `/debug` | 1.3.1(12w27a) | <span class="mc-green mc-bold">現役</span> |
| `/publish` | 1.3.1(12w24a) | <span class="mc-green mc-bold">現役</span> |
| `/gamerule` | 1.4.2(12w32a) | <span class="mc-green mc-bold">現役(1.21.11でレジストリ方式に全面刷新)</span> |
| `/particle` | 1.4.2頃 | <span class="mc-green mc-bold">現役</span> |
| `/testfor` | 1.4.2頃 | <span class="mc-red mc-bold">削除(セレクタ構文に統合)</span> |
| `/scoreboard` | 1.5頃 | <span class="mc-green mc-bold">現役</span> |
| `/team` | 1.5頃 | <span class="mc-green mc-bold">現役</span> |
| `/achievement` | 1.7.2頃 | <span class="mc-red mc-bold">削除(1.12で/advancementに置換)</span> |
| `/setidletimeout` | 1.7.2(13w38a) | <span class="mc-green mc-bold">現役</span> |
| `/tellraw` | 1.7.2頃 | <span class="mc-green mc-bold">現役(1.21.5でSNBT表記に変更)</span> |
| `/spreadplayers` | 1.6.1(13w23a) | <span class="mc-green mc-bold">現役</span> |
| `/playsound` | 1.6.1-pre | <span class="mc-green mc-bold">現役</span> |
| `/execute` | 1.8(14w07a) | <span class="mc-green mc-bold">現役(構文が大幅拡張)</span> |
| `/clone` | 1.8(14w03a) | <span class="mc-green mc-bold">現役</span> |
| `/blockdata` | 1.8 | <span class="mc-red mc-bold">削除(1.13で/dataに統合)</span> |
| `/entitydata` | 1.8 | <span class="mc-red mc-bold">削除(1.13で/dataに統合)</span> |
| `/replaceitem` | 1.8(14w26a) | <span class="mc-red mc-bold">削除(1.17で/item replaceに置換)</span> |
| `/testforblock` | 1.8 | <span class="mc-green mc-bold">現役</span> |
| `/title` | 1.8(14w20a) | <span class="mc-green mc-bold">現役</span> |
| `/trigger` | 1.8(14w06a) | <span class="mc-green mc-bold">現役</span> |
| `/worldborder` | 1.8 | <span class="mc-green mc-bold">現役(1.21.11で単位がティックに変更)</span> |
| `/stats` | 1.8頃 | <span class="mc-red mc-bold">削除(/execute storeに統合)</span> |
| `/effect` | 1.8以前〜 | <span class="mc-green mc-bold">現役</span> |
| `/enchant` | 1.8以前〜 | <span class="mc-green mc-bold">現役</span> |
| `/fill` | 1.8 | <span class="mc-green mc-bold">現役</span> |
| `/setblock` | 1.8 | <span class="mc-green mc-bold">現役</span> |
| `/summon` | 1.8以前〜 | <span class="mc-green mc-bold">現役</span> |
| `/testforblocks` | 1.9(15w...) | <span class="mc-red mc-bold">削除</span> |
| `/stopsound` | 1.9.3-pre2 | <span class="mc-green mc-bold">現役</span> |
{:.cmdtable}

## 最新(26.2)時点で存在するコマンド一覧

Minecraft Wiki「Category:Commands」に現在登録されている全コマンド。1.10.2以降に新規追加されたものに黄バッジを付けています。

| コマンド | 導入バージョン | 備考 |
|---|---|---|
| `/advancement` | 1.12(17w13a) | <span class="mc-yellow mc-bold">新規</span> /achievementの後継 |
| `/attribute` | 1.16頃 | <span class="mc-yellow mc-bold">新規</span> |
| `/bossbar` | 1.13(18w05a) | <span class="mc-yellow mc-bold">新規</span> |
| `/clear` | 1.8以前〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/clone` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/damage` | 1.19.4 | <span class="mc-yellow mc-bold">新規</span> |
| `/data` | 1.13 | <span class="mc-yellow mc-bold">新規</span> blockdata/entitydataを統合 |
| `/datapack` | 1.13 | <span class="mc-yellow mc-bold">新規</span> |
| `/debug` | 1.3.1 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/defaultgamemode` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/deop` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/dialog` | 1.21.6頃 | <span class="mc-yellow mc-bold">新規</span> UIダイアログ表示 |
| `/difficulty` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/effect` | 1.8以前〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/enchant` | 1.8以前〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/execute` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続(構文は別物レベルに拡張)</span> |
| `/experience` | 初期〜(/xp) | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/fetchprofile` | 1.16〜1.19頃 | <span class="mc-yellow mc-bold">新規</span> デバッグ用 |
| `/fill` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/fillbiome` | 1.19.4 | <span class="mc-yellow mc-bold">新規</span> |
| `/forceload` | 1.13 | <span class="mc-yellow mc-bold">新規</span> |
| `/function` | 1.12 | <span class="mc-yellow mc-bold">新規</span> データパック関数実行 |
| `/gamemode` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/gamerule` | 1.4.2 | <span class="mc-green mc-bold">1.10.2から存続(1.21.11で構文刷新)</span> |
| `/give` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/help` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/item` | 1.17(20w46a) | <span class="mc-yellow mc-bold">新規</span> /replaceitemの後継 |
| `/jfr` | 1.16頃 | <span class="mc-yellow mc-bold">新規</span> プロファイラ起動 |
| `/kick` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/kill` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/list` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/locate` | 1.11(16w39a) | <span class="mc-yellow mc-bold">新規</span> |
| `/loot` | 1.14 | <span class="mc-yellow mc-bold">新規</span> |
| `/me` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/msg(/tell・/w)` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/op` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/particle` | 1.4.2頃 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/perf` | 1.16頃 | <span class="mc-yellow mc-bold">新規</span> デバッグ用 |
| `/place` | 1.19 | <span class="mc-yellow mc-bold">新規</span> structure/feature/jigsaw配置 |
| `/playsound` | 1.6.1-pre | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/publish` | 1.3.1 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/random` | 1.19.4 | <span class="mc-yellow mc-bold">新規</span> |
| `/recipe` | 1.12 | <span class="mc-yellow mc-bold">新規</span> |
| `/reload` | 1.8頃 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/return` | 1.20.2 | <span class="mc-yellow mc-bold">新規</span> function内の早期return |
| `/ride` | 1.20.2 | <span class="mc-yellow mc-bold">新規</span> |
| `/rotate` | 1.19頃 | <span class="mc-yellow mc-bold">新規</span> structure回転 |
| `/save-all/-off/-on` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/say` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/schedule` | 1.14 | <span class="mc-yellow mc-bold">新規</span> function遅延実行 |
| `/scoreboard` | 1.5頃 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/seed` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/setblock` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/setidletimeout` | 1.7.2 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/setworldspawn` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/spawnpoint` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続(26.1でpitch必須化)</span> |
| `/spectate` | 1.14 | <span class="mc-yellow mc-bold">新規</span> |
| `/spreadplayers` | 1.6.1 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/stop` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/stopsound` | 1.9.3-pre2 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/stopwatch` | 26.1 | <span class="mc-yellow mc-bold">新規</span> リアル時間計測 |
| `/summon` | 1.8以前〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/swing` | 1.20台 | <span class="mc-yellow mc-bold">新規</span> 腕振りアニメーション |
| `/tag` | 1.13(17w45a) | <span class="mc-yellow mc-bold">新規</span> |
| `/team` | 1.5頃 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/teammsg(/tm)` | 1.5頃 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/teleport(/tp)` | 初期〜/1.10 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/tellraw` | 1.7.2頃 | <span class="mc-green mc-bold">1.10.2から存続(1.21.5でSNBT化)</span> |
| `/test` | 1.17頃 | <span class="mc-yellow mc-bold">新規</span> ゲームテストフレームワーク |
| `/tick` | 1.20.2 | <span class="mc-yellow mc-bold">新規</span> ティック速度・フリーズ制御 |
| `/time` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続(26.1でディメンション単位化)</span> |
| `/title` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/transfer` | 1.20.5 | <span class="mc-yellow mc-bold">新規</span> 別サーバーへ移動 |
| `/trigger` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/unpublish` | 1.20台 | <span class="mc-yellow mc-bold">新規</span> |
| `/version` | 1.19頃 | <span class="mc-yellow mc-bold">新規</span> |
| `/waypoint` | 1.21.6 | <span class="mc-yellow mc-bold">新規</span> Chase the Skiesで追加 |
| `/weather` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/whitelist` | 初期〜 | <span class="mc-green mc-bold">1.10.2から存続</span> |
| `/worldborder` | 1.8 | <span class="mc-green mc-bold">1.10.2から存続(26.1でticks単位化)</span> |
{:.cmdtable}

<div class="note" markdown="1">

**注記:** 「初期〜」「〜頃」と記載したコマンドは、Minecraft Wikiの個別ページで正確なスナップショット番号までは特定できなかったものの、1.10.2以前から存在が確認できているものです。プロジェクトで実際に使用しているコマンドがあれば、該当コマンドのMinecraft Wikiページ(`https://minecraft.wiki/w/Commands/<コマンド名>`)の「History」節で正確な変更点を確認することを推奨します。


特に1.10.2ベースのデータパック/コマンドブロックで**確実に修正が必要**なのは、削除された `/achievement` `/blockdata` `/entitydata` `/replaceitem` `/testfor` `/testforblocks` `/stats` `/toggledownfall` の使用箇所です。

</div>

## 出典

[Category:Commands – Minecraft Wiki](https://minecraft.wiki/w/Category:Commands) /
各コマンドの個別ページ(例: [/execute](https://minecraft.wiki/w/Commands/execute), [/data](https://minecraft.wiki/w/Commands/data) など)の History 節
