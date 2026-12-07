"""サイトの入口（nexus.html）を生成する：主な機能へのカードと、source/page の記事・ツールの一覧。

使い方: python source/tool/build_portal.py
記事を source/page に足したら再生成する。題はファイル名（【】はタグ）から、画像は同じ名前の .png/.jpg/.gif から取る。
"""
import os, re, html, subprocess, urllib.parse

SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PAGES = os.path.join(SITE, 'source', 'page')
OUT = os.path.join(SITE, 'nexus.html')

# 主な機能（ヘッダーのナビゲーションと同じ並び）。画像はサイトの見出し帯と同じタイトル画像
FEATURES = [
    ('/source/page/arsenal/', '⚓', '格納庫', 'Project✯NEXUS が公開している作品。ワールド・データパック・MOD・リソースパックの紹介とダウンロード。', 'hero-sea'),
    ('/source/page/worlds/', '🗺️', '配布ワールド', '有志が作った Minecraft の配布ワールドの紹介。投稿もここから。', 'hero-falls'),
    ('/source/page/updates/', '📰', '更新情報', 'neo の更新の履歴とお知らせ。', 'hero-village'),
    ('/source/page/tusbneo/', '☁️', 'TUSB NEO 攻略wiki', 'The Unusual SkyBlock -Edition NEØ- のエリア・モブ・アイテム・コマンドの解析。', 'hero-palace'),
    ('/source/page/players/', '👥', '艦員名簿', 'NEXUS で遊んでいるプレイヤーの一覧。', 'hero-village'),
    ('/source/page/feedback/', '💡', '要望・報告', 'ゲーム内や Discord から届いた要望・質問の対応状況。', 'hero-falls'),
    ('/source/page/bug/', '🐞', 'バグトラッカー', '見つかった不具合と修正の状況。', 'hero-palace'),
]
EXCLUDE = re.compile(r'^(404\.html|説明：.*)$')
PLACEHOLDER_TITLES = re.compile(r'^(𝑪𝒂𝒕𝒄𝒉.*|404 Not Found|タイトル|)$')


def esc(s):
    return html.escape(s, quote=True)


def updated(path):
    try:
        r = subprocess.run(['git', '-C', SITE, 'log', '--diff-filter=A', '--follow', '--format=%cs', '--', path], capture_output=True, text=True, encoding='utf-8')
        lines = r.stdout.split()
        return lines[-1] if lines else ''  # 最初に置かれた日（公開日）
    except OSError:
        return ''


def articles():
    items = []
    for f in sorted(os.listdir(PAGES)):
        p = os.path.join(PAGES, f)
        if not f.endswith(('.html', '.md')) or not os.path.isfile(p) or EXCLUDE.match(f):
            continue
        stem = f.rsplit('.', 1)[0]
        base = stem.strip()
        tags = re.findall(r'【([^】]+)】', base)
        name = re.sub(r'【[^】]+】', ' ', base).strip(' ：:') or base
        src = open(p, encoding='utf-8', errors='replace').read()
        if f.endswith('.md'):
            # Markdown の記事（Jekyll が .html にする）。題と説明は冒頭の front matter から
            fm = re.match(r'---\n(.*?)\n---', src.replace('\r\n', '\n'), re.S)
            if not fm or not re.search(r'^layout:\s*article\s*$', fm.group(1), re.M):
                continue
            val = lambda k: (re.search(r'^%s:\s*"?(.*?)"?\s*$' % k, fm.group(1), re.M) or [None, ''])[1]
            sub, desc = val('title'), val('description')
        else:
            m = re.search(r'<title>([^<]*)</title>', src)
            sub = m.group(1).strip() if m else ''
            m = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', src)
            desc = m.group(1).strip() if m else ''
        if PLACEHOLDER_TITLES.match(sub) or sub == name:
            sub = ''
        thumb = next((stem + e for e in ('.png', '.jpg', '.gif', '.webp') if os.path.isfile(os.path.join(PAGES, stem + e))), None)
        items.append({'file': stem + '.html', 'name': name, 'sub': sub, 'desc': desc, 'tags': [t.strip() for t in tags] or ['その他'],
                      'thumb': thumb, 'date': updated(os.path.join('source', 'page', f))})
    items.sort(key=lambda it: it['date'], reverse=True)
    return items


def url(rel):
    return '/source/page/' + urllib.parse.quote(rel)


def build():
    items = articles()
    tags = []
    for it in items:
        for t in it['tags']:
            if t not in tags:
                tags.append(t)
    tags.sort(key=lambda t: (t == 'その他', -sum(t in it['tags'] for it in items)))

    feat = ''.join(
        '<a class="card pt-feat" href="%s" style="--img:url(/source/asset/site/%s-s.webp)"><b><span class="ic">%s</span>%s</b><span>%s</span></a>'
        % (esc(href), img, ic, esc(title), esc(desc)) for href, ic, title, desc, img in FEATURES)
    side_feat = ''.join('<li><a href="%s">%s %s</a></li>' % (esc(href), ic, esc(title)) for href, ic, title, desc, img in FEATURES)
    side_tags = '<li><a href="#articles" data-t="">すべて <small>%d 件</small></a></li>' % len(items) + ''.join(
        '<li><a href="#articles" data-t="%s">%s <small>%d 件</small></a></li>' % (esc(t), esc(t), sum(t in it['tags'] for it in items)) for t in tags)
    cards = []
    for it in items:
        thumb = ('<img src="%s" alt="" loading="lazy">' % esc(url(it['thumb']))) if it['thumb'] else '<span class="noimg">📄</span>'
        cards.append(
            '<a class="pt-card" href="%s" data-tags="%s"><div class="thumb">%s</div><div class="cb"><h3>%s</h3>%s<p class="meta">%s%s</p></div></a>'
            % (esc(url(it['file'])), esc('|'.join(it['tags'])), thumb,
               esc(it['name']), ('<p class="sub">%s</p>' % esc(it['sub'] or it['desc'])) if (it['sub'] or it['desc']) else '',
               ''.join('<span class="tag">%s</span>' % esc(t) for t in it['tags']), ('<time>%s</time>' % it['date']) if it['date'] else ''))
    chips = '<button class="on" data-t="" aria-pressed="true">すべて %d</button>' % len(items) + ''.join(
        '<button data-t="%s" aria-pressed="false">%s %d</button>' % (esc(t), esc(t), sum(t in it['tags'] for it in items)) for t in tags)

    page = """<!-- 名称：The NEXUS Anchor (Internet：ウェブページ) -->
<!-- 説明：Project-NEXUSの一般公開可能な情報を発信する艦外通信網であり最外殻機構。 -->
<!-- このページは source/tool/build_portal.py が生成する。手で直さず、スクリプトを直して再生成する -->
<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>NEXUS異空旅団｜逓信観測局 - Project✯NEXUS</title>
    <meta name="description" content="Project✯NEXUS の公式サイト。作品・配布ワールド・更新情報・TUSB NEO 攻略wiki・記事とツールへの入口。" />
    <meta name="theme-color" content="#1e28d2" />
    <link rel="icon" href="/icon.png" />
    <meta property="og:image" content="https://nemonowa.github.io/banner.png" />
    <meta property="og:title" content="NEXUS異空旅団｜逓信観測局" />
    <meta property="og:description" content="The Official Web-Site for Project✯NEXUS. Copyright © SoraFlete. All Rights Reserved." />
    <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/styles.css" />
    <link rel="stylesheet" href="/source/page/tusbneo/wiki.css" />
    <link rel="stylesheet" href="/source/asset/site/portal.css" />
    <script src="/scripts.js"></script>
    <script>try{var t=localStorage.getItem('wk-theme');if(t)document.documentElement.dataset.wkTheme=t}catch(e){}</script>
  </head>
  <body>
    <header id="header"></header>
    <main class="wk portal" id="wk">
<a class="skip" href="#content">本文へ移動</a>
<div class="wrap"><nav id="side" aria-label="サイトのメニュー"><h3>主な区画</h3><ul>%(side_feat)s</ul><h3>記事・ツール</h3><ul class="pt-side-tags">%(side_tags)s</ul><h3>最近のコメント</h3><ul><li><a href="/source/page/board/">掲示板を見る</a></li></ul></nav>
<article id="content">
<h1>NEXUS異空旅団｜逓信観測局</h1>
<div class="box">Project✯NEXUS の一般公開可能な情報を発信する艦外通信網。作品・ワールド・記録への入口です。</div>

<h2>主な区画</h2>
<div class="cards pt-feats">%(feat)s</div>

<h2 id="articles">記事・ツール <small class="pt-count"><span id="pt-n">%(n)d</span> 件</small></h2>
<div class="tabs pt-chips" role="group" aria-label="タグで絞り込む">%(chips)s</div>
<div class="pt-grid">%(cards)s</div>
<p class="pt-empty" hidden>当てはまる記事がありません。</p>
</article></div>
<script>
(function () {
  var tag = "";
  function apply() {
    var n = 0;
    document.querySelectorAll(".pt-card").forEach(function (c) {
      var ok = !tag || c.dataset.tags.split("|").indexOf(tag) >= 0;
      c.hidden = !ok; if (ok) n++;
    });
    document.getElementById("pt-n").textContent = n;
    document.querySelector(".pt-empty").hidden = n > 0;
    document.querySelectorAll(".pt-chips button").forEach(function (x) { var on = x.dataset.t === tag; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    document.querySelectorAll(".pt-side-tags li").forEach(function (li) { li.classList.toggle("cur", li.firstChild.dataset.t === tag); });
  }
  function pick(t) { tag = t; apply(); }
  document.querySelectorAll(".pt-chips button").forEach(function (b) { b.addEventListener("click", function () { pick(b.dataset.t); }); });
  document.querySelectorAll(".pt-side-tags a").forEach(function (a) { a.addEventListener("click", function () { pick(a.dataset.t); }); });
  apply();
})();
</script>
    </main>
    <footer id="footer"></footer>
    <div id="ui"></div>
    <script src="/source/page/tusbneo/wiki.js" defer></script>
  </body>
</html>
""" % {'feat': feat, 'cards': ''.join(cards), 'chips': chips, 'n': len(items), 'side_feat': side_feat, 'side_tags': side_tags}
    open(OUT, 'w', encoding='utf-8', newline='\n').write(page)
    print(len(items), 'articles ->', OUT)


if __name__ == '__main__':
    build()
