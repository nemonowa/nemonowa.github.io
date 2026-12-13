# nemonowa.github.io（Project✯NEXUS のサイト）

**返事・報告・コミットのメッセージは日本語で、簡潔に。**

GitHub Pages（Jekyll）で公開している静的なサイト。公開先は https://nemonowa.github.io 。main に push すると、そのまま公開される。

## 場所
| 場所 | 中身 |
|---|---|
| `index.html`・`nexus.html` | 入口。どちらも生成物で手で直さない：`index.html` は `source/tool/build_index.py`（元は `LINK of NEXUS three.js版【Web】.html`）、`nexus.html` は `build_portal.py` |
| `header.html`・`footer.html`・`scripts.js`・`styles.css` | メインのページの共通のヘッダー・フッター |
| `frame.js` | 単独のページ（記事・ツール）の上下の細い帯 |
| `mctext.css`・`mctext.js` | マイクラの文字の色（`mc-*`・`§` の書式・§k の動き・見出しの色）。サイト共通。`frame.js`・`scripts.js` が読み込む |
| `comments.js` | コメント欄（giscus。GitHub Discussions） |
| `_layouts/article.html` | 記事（`source/page/*.md`）の型 |
| `_layouts/tusbneo.html`・`_data/tusbneo_nav.yml` | TUSB NEO 攻略wiki の型と左のメニュー |
| `_data/tusbneo_island*.yml`・`_includes/tusbneo_*.html` | 攻略wiki の島のカードと解説 |
| `source/page/` | 記事（`<題>【タグ】.md`）と、区画ごとのフォルダ |
| `source/page/article/` | 記事の CSS・JS（`article.css`・`mapan.css`・`disc-art.*`） |
| `source/page/tusbneo/` | TUSB NEO 攻略wiki（`.md`＋`wiki.css`・`wiki.js`・`map.js`） |
| `source/data/` | ほかのリポジトリやボットが書き出す JSON。手で直さない |
| `source/asset/<種類>/` | 画像・音などを拡張子ごとに（`webp`・`png`・`gif`・`mp3` …） |
| `source/tool/` | 生成の道具（下）とブラウザで使う道具の HTML |
| `.github/` | 最近のコメントを `source/data/comments.json` へ書き出す Actions |

## 最初に読むもの
- 記事を足す・直す → スキル `site-article`
- 攻略wiki → スキル `tusbneo-wiki`
- 表示を確かめる・入口を作り直す → スキル `site-build`
- 場所ごとの決まりは `.claude/rules/`（触るファイルに合わせて自動で読まれる）

## 守ること
- **生成物を手で直さない。** `index.html`（build_index.py）、`nexus.html`（build_portal.py）、`source/page/arsenal/`（build_arsenal.py）、`source/data/`（C.A.I.・nexus.neo・Actions）。直すのは生成元。理由：次の生成で消える。
- **記事は Markdown と型で書く。** 新しい記事は `source/page/<題>【タグ】.md`（`layout: article`）。HTML を一から書かない。理由：見た目と頭書き（og・構造化データ）を型でそろえるため（2026-12 に移した）。
- **色はマイクラの色（`mc-*`・`§`）で付ける。** 記事やページの CSS に新しい色を足さない。理由：明るい表示の色の差し替えを `mctext.css` の1か所で済ませるため。
- **サイト内の読み込みは、ルートからの絶対パス（`/mctext.js` など）か相対パス。** og:image だけは絶対 URL。
- **ファイル名の日本語・空白・【】はそのまま。** 入口の題とタグはファイル名から取る。画像は同じ名前の `.png`・`.jpg`・`.gif`。
- **公開する物に個人のパス・ユーザー名を書かない**（`C:\Users\…` は `%LOCALAPPDATA%` などに直す）。
- 案内のファイル（CLAUDE.md・AGENTS.md・CHANGELOG.md）は `_config.yml` の exclude で公開から外してある。足したらここにも足す。
- 確かめは `jekyll build` を作業用のフォルダへ出して見る。`_site/` や `.jekyll-cache/` をコミットしない。
- 変更を `CHANGELOG.md` の「未公開」に1行で足す。

## 関わるリポジトリ
- nexus.neo（`neo/admin/changelog/export_to_site.py`）→ `source/data/updates.json`・`updates/`
- project-cai（C.A.I.。Discord のボット）→ `bugs.json`・`players.json`・`worlds.json`・`skins/`
- Project-NEXUS（作品）→ `build_arsenal.py` で `source/page/arsenal/`
- 攻略wiki の生成元：`Anatomische Tabellen/TUSB NEO 攻略wiki/_生成スクリプト/build_wiki.py`（`search_index.js` もここから）。島の敵・宝箱と、図鑑に足した敵は nexus.neo の `neo/admin/asset_gen/structure/skyblock/`（スキル `tusbneo-wiki`）
- 検索の数字（Search Console）：画面の「エクスポート → CSV」の zip を `python _tools/search_console.py <zip> ...` に渡す（絞り込みなし＝8〜20 位のページ、ページで絞ったもの＝タイトル等に無い検索語）。結果は ~/.nemonowa_gsc/。Google Cloud は使わない（2段階認証が要るため）。
