---
paths:
  - "source/data/**"
  - "source/page/arsenal/**"
  - "nexus.html"
  - ".github/**"
---

# 生成物とデータ

ここのファイルはほかの物が書き出す。手で直さず、生成元を直して書き出し直す。

| ファイル | 書き出す物 |
|---|---|
| `nexus.html` | `python source/tool/build_portal.py` |
| `source/page/arsenal/` | `python source/tool/build_arsenal.py [Project-NEXUS の場所]` |
| `source/data/updates.json`・`updates/neoskybox-vNN.html` | nexus.neo の `neo/admin/changelog/export_to_site.py` |
| `bugs.json`・`players.json`・`worlds.json`・`skins/` | C.A.I.（project-cai） |
| `comments.json` | `.github/workflows/comments.yml`（bot がコミットする） |

- bot のコミット（「最近のコメントを更新」）とぶつかるので、push の前に `git pull --rebase` する。
- JSON の形を変える時は、読む側のページ（`source/page/<区画>/index.html`）も合わせて直す。
