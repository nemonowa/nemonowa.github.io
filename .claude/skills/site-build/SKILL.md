---
name: site-build
description: nemonowa.github.io を手元で Jekyll で作って表示を確かめる時、入口（nexus.html）や格納庫を生成し直す時に使う。「表示を確かめる」「ビルド」「プレビュー」「nexus.html」「build_portal」「build_arsenal」が出たら使う。
---

# 作る・確かめる

## Jekyll で作る（Windows・PowerShell）
Ruby 3.3（DevKit つき）と gem の jekyll・jekyll-sitemap・kramdown-parser-gfm を使う。無ければ `winget install RubyInstallerTeam.RubyWithDevKit.3.3` の後に `gem install jekyll jekyll-sitemap kramdown-parser-gfm`。

```powershell
$r=(gci C:\Ruby33* -Directory|select -First 1).FullName; $env:Path="$r\bin;$env:Path"; jekyll build -d $env:TEMP\nexus-site
python -m http.server 8766 -d $env:TEMP\nexus-site
```
- 出力はリポジトリの外へ。`_site/`・`.jekyll-cache/` はコミットしない（`.gitignore` 済み）。
- 日本語のファイル名は URL で `%` に直して開く。
- 見終えたらサーバーを止める。
- Git Bash で作る時は `export PATH="/c/Ruby33-x64/bin:$PATH" LANG=C.UTF-8 RUBYOPT=-Eutf-8` を先に実行し、`jekyll build --disable-disk-cache -d <リポジトリの外>` にする（日本語のファイルの読み込みで止まらず、`.jekyll-cache/` も作らない）。

## 見る所
- 記事・wiki・メインのページを1つずつ。暗い表示と明るい表示（OS の設定か `prefers-color-scheme` の切り替え）。
- 古い CSS・JS が残るので強く再読み込みする。
- 変換の前後を比べる時は、見出し・表・画像・リンクの数を数えて合わせる。

## 生成の道具（`source/tool/`）
| 道具 | すること |
|---|---|
| `build_portal.py` | `nexus.html`（主な区画のカードと、記事・ツールの一覧）。記事を足したら毎回 |
| `build_arsenal.py [場所]` | 格納庫（Project-NEXUS の作品）のページ。既定の場所は `C:/nexusource/admin/Project-NEXUS` |
| `tusbneo_ehp.py` | wiki のモブの表を実効HP の形へ（`.html` だけ。`.md` に移した今の wiki では何もしない） |
| `tusbneo_island_search.rb` | wiki の検索で、島の説明を作り直す（島の説明・解説・敵を直した後） |
| `head_viewer.html`・`region_viewer.html` | ブラウザで使う道具（頭・リージョン） |

Python は Pillow が要る（build_arsenal.py）。
