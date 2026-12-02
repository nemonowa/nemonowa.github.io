"""格納庫（Project-NEXUS リポジトリの作品）のページを、手元の写しから生成する。

使い方: python source/tool/build_arsenal.py [Project-NEXUS の場所]
  既定の場所は C:/nexusource/admin/Project-NEXUS。
  出力は source/page/arsenal/（index.html・作品ごとの HTML・img/）。生成物は手で直さず、README を直して再生成する。
大きなファイル（zip・jar など）はサイトへ写さず、GitHub のファイルへのリンクにする。
"""
import sys, os, re, html, json, shutil, urllib.parse
from PIL import Image

SITE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else 'C:/nexusource/admin/Project-NEXUS'
OUT = os.path.join(SITE, 'source', 'page', 'arsenal')
REPO = 'https://github.com/nexusource/Project-NEXUS'
RAW_PREFIXES = [
    'https://raw.githubusercontent.com/nexusource/Project-NEXUS/refs/heads/main/',
    'https://raw.githubusercontent.com/nexusource/Project-NEXUS/main/',
    'https://github.com/nexusource/Project-NEXUS/raw/main/',
    'https://github.com/nexusource/Project-NEXUS/blob/main/',
]
# 仮の値のままのリンク（アカウントが決まるまで出さない）
PLACEHOLDER = re.compile(r'yourhandle|yourusername|yourchannel|あなたの|YOUR_USER_ID|yourinvitecode')

# フォルダ名 → (ページ名, 並び順)。ここに無いフォルダも自動で拾う
SLUGS = {
    'AnchorDrive': 'anchordrive', 'THE WORLD OF WONDERS': 'twow', 'The Abyssal Hollow': 'abyssal-hollow',
    'The 1000m Dropper': 'dropper', 'NeoFunctions': 'neofunctions', 'Better-HP-GUI': 'better-hp-gui',
    'NeoMods': 'neomods', 'NeoTextures': 'neotextures', 'RealPotion': 'realpotion',
    'nemos visual aid': 'nemos-visual-aid', 'TUSB NEO：World': 'tusbneo-world', 'TUSB NEO：Resource': 'tusbneo-resource',
    'Project-NEXUS': 'project-nexus',
}
KIND_JA = {'exe': '実行ファイル', 'World': 'ワールド', 'Datapack': 'データパック', 'MCmod': 'MOD',
           'Resource': 'リソースパック'}
KIND_ICON = {'exe': '⚓', 'World': '🌍', 'Datapack': '🧬', 'MCmod': '🧩', 'Resource': '🎨', '': '📦'}
# README の書き出しが紹介文になっていない作品だけ、一覧に出す紹介文を補う
SUMMARY = {}
IMG_EXT = ('.png', '.jpg', '.jpeg', '.gif', '.webp')
SKIP_FILES = re.compile(r'^(dummy\.(zip|exe)|readme(_old)?\.(md|txt)|icon\.png|pack\.png|pack\.mcmeta|起動方法\.md)$', re.I)


def esc(s):
    return html.escape(s, quote=True)


def parse_folder(name):
    """「名前：種類 - by 作者」を分ける（書式が違うフォルダもある）"""
    m = re.match(r'^(.*?)(?:：(\w+))?\s*-\s*by\s+(.+)$', name)
    if m:
        return m.group(1).strip(), (m.group(2) or ''), m.group(3).strip()
    return name, '', ''


def slug_for(folder):
    for k, v in SLUGS.items():
        if folder.startswith(k):
            return v
    return re.sub(r'[^a-z0-9]+', '-', folder.lower()).strip('-') or 'item'


# ---------- 画像 ----------
def put_image(src, slug, name, max_w=1400):
    """作品の画像を縮小してサイトへ写し、サイト内の相対パスを返す"""
    os.makedirs(os.path.join(OUT, 'img', slug), exist_ok=True)
    base = re.sub(r'[^A-Za-z0-9_-]+', '_', os.path.splitext(name)[0]) or 'img'
    try:
        im = Image.open(src)
    except Exception:
        return None
    if getattr(im, 'is_animated', False):
        dst = os.path.join('img', slug, base + os.path.splitext(name)[1].lower())
        shutil.copyfile(src, os.path.join(OUT, dst))
        return dst.replace(os.sep, '/')
    small_pixel = im.width <= 128  # アイコンなどのドット絵は拡大時にぼかさないよう、そのまま写す
    if small_pixel:
        dst = os.path.join('img', slug, base + '.png')
        im.save(os.path.join(OUT, dst))
        return dst.replace(os.sep, '/')
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    dst = os.path.join('img', slug, base + '.webp')
    im.save(os.path.join(OUT, dst), quality=80, method=6)
    return dst.replace(os.sep, '/')


# ---------- Markdown（README で使っている範囲だけ） ----------
URL_RE = re.compile(r'(?<!["\'=(])\bhttps?://[^\s<>"\')\]]+')


class Md:
    def __init__(self, folder, slug):
        self.folder, self.slug = folder, slug

    def local_src(self, url):
        """Project-NEXUS の生ファイルの URL・相対パスを、手元の写しのファイルへ直す"""
        u = url
        for p in RAW_PREFIXES:
            if u.startswith(p):
                rel = urllib.parse.unquote(u[len(p):])
                f = os.path.join(SRC, rel)
                return f if os.path.isfile(f) else None
        if not re.match(r'^[a-z]+:', u):
            f = os.path.join(SRC, self.folder, urllib.parse.unquote(u))
            return f if os.path.isfile(f) else None
        return None

    def img_url(self, url):
        f = self.local_src(url)
        if f and f.lower().endswith(IMG_EXT):
            r = put_image(f, self.slug, os.path.basename(os.path.dirname(f)) + '_' + os.path.basename(f))
            if r:
                if not getattr(self, 'first_img', None):
                    self.first_img = r
                return r
        return url

    def link_url(self, url):
        if re.match(r'^[a-z]+:', url) or url.startswith('#'):
            return url
        # README の相対リンクは GitHub 上のファイルへ
        return REPO + '/blob/main/' + urllib.parse.quote(self.folder + '/' + url if self.folder else url)

    def inline(self, t):
        codes = []

        def keep(m):
            codes.append('<code>' + esc(m.group(1)) + '</code>')
            return '\x00%d\x00' % (len(codes) - 1)
        t = re.sub(r'`([^`]+)`', keep, t)
        t = esc(t).replace('&amp;nbsp;', '&nbsp;')

        def img(m):
            alt, url = html.unescape(m.group(1)), html.unescape(m.group(2))
            if PLACEHOLDER.search(url):
                return ''
            return '<img src="%s" alt="%s" loading="lazy">' % (esc(self.img_url(url)), esc(alt))

        def link(m):
            label, url = m.group(1), html.unescape(m.group(2))
            if PLACEHOLDER.search(url) or PLACEHOLDER.search(label):
                return ''
            return '<a href="%s"%s>%s</a>' % (esc(self.link_url(url)), ' target="_blank" rel="noopener"' if url.startswith('http') else '', label)
        # 画像つきリンク [![..](..)](..) は内側の画像から先に置き換える
        t = re.sub(r'!\[([^\]]*)\]\(([^)\s]+)\)', img, t)
        t = re.sub(r'\[((?:<img[^>]*>|[^\]])*)\]\(([^)\s]+)\)', link, t)
        t = re.sub(r'(?<![="\w])(https?://[^\s<>"]+)', lambda m: '<a href="%s" target="_blank" rel="noopener">%s</a>' % (m.group(1), m.group(1)), t)
        t = re.sub(r'(\*\*|__)(.+?)\1', r'<strong>\2</strong>', t)
        t = re.sub(r'\|\|(.+?)\|\|', r'<span class="spoiler" tabindex="0">\1</span>', t)
        t = re.sub(r'\x00(\d+)\x00', lambda m: codes[int(m.group(1))], t)
        return t

    def raw_html(self, block):
        """README に直接書かれた HTML（表・画像の並び）。画像は手元の写しへ直す"""
        block = re.sub(r'(<img[^>]*?src=")([^"]+)"', lambda m: m.group(1) + esc(self.img_url(html.unescape(m.group(2)))) + '"', block)
        block = re.sub(r'(<a[^>]*?href=")([^"]+)"', lambda m: m.group(1) + esc(self.img_url(html.unescape(m.group(2))) if html.unescape(m.group(2)).lower().endswith(IMG_EXT) else self.link_url(html.unescape(m.group(2)))) + '"', block)
        block = re.sub(r'\s(width|height)="\d+"', '', block)
        block = re.sub(r'<script.*?</script>', '', block, flags=re.S | re.I)
        return block

    def render(self, text):
        lines = text.replace('\r\n', '\n').split('\n')
        out, i, n = [], 0, len(lines)
        para = []

        def flush():
            if not para:
                return
            body = [l for l in para]
            if is_ascii_art(body):
                out.append('<pre class="aa">' + esc('\n'.join(body)) + '</pre>')
            else:
                parts = []
                for l in body:
                    hard = l.endswith('  ')
                    parts.append(self.inline(l.strip()) + ('<br>' if hard else ''))
                txt = '\n'.join(parts).replace('<br>\n', '<br>')
                # 改行は段落の中でも残す（README は1行ずつ意味を持たせて書かれている）
                txt = txt.replace('\n', '<br>')
                if txt.strip():
                    out.append('<p>' + txt + '</p>')
            para.clear()

        while i < n:
            l = lines[i]
            s = l.strip()
            if s.startswith('```'):
                flush()
                lang = s[3:].strip()
                j = i + 1
                buf = []
                while j < n and not lines[j].strip().startswith('```'):
                    buf.append(lines[j]); j += 1
                out.append('<pre class="code"%s><code>%s</code></pre>' % (' data-lang="%s"' % esc(lang) if lang else '', esc('\n'.join(buf))))
                i = j + 1
                continue
            if not s:
                flush(); i += 1; continue
            m = re.match(r'^(#{1,6})\s+(.*)$', s)
            if m:
                flush()
                lv = min(len(m.group(1)) + 1, 6)  # ページの h1 は作品名なので1段下げる
                out.append('<h%d>%s</h%d>' % (lv, self.inline(m.group(2).strip()), lv))
                i += 1; continue
            if re.match(r'^(-{3,}|\*{3,}|_{3,})$', s):
                flush(); out.append('<hr>'); i += 1; continue
            if s.startswith('<'):
                flush()
                buf = []
                while i < n and lines[i].strip():
                    buf.append(lines[i]); i += 1
                blk = '\n'.join(buf)
                if re.match(r'^</?div', blk.strip(), re.I):
                    continue  # 中央寄せの div は外す（中身は次の行から普通に読む）
                out.append(self.raw_html(blk))
                continue
            if s.startswith('|') and i + 1 < n and re.match(r'^\|?\s*:?-{2,}', lines[i + 1].strip()):
                flush()
                head = [c.strip() for c in s.strip('|').split('|')]
                i += 2
                rows = []
                while i < n and lines[i].strip().startswith('|'):
                    rows.append([c.strip() for c in lines[i].strip().strip('|').split('|')]); i += 1
                out.append('<div class="tbl"><table><thead><tr>' + ''.join('<th>%s</th>' % self.inline(c) for c in head) + '</tr></thead><tbody>' +
                           ''.join('<tr>' + ''.join('<td>%s</td>' % self.inline(c) for c in r) + '</tr>' for r in rows) + '</tbody></table></div>')
                continue
            if s.startswith('>'):
                flush()
                buf = []
                while i < n and lines[i].strip().startswith('>'):
                    buf.append(lines[i].strip()[1:].strip()); i += 1
                out.append('<blockquote>' + '<br>'.join(self.inline(b) for b in buf) + '</blockquote>')
                continue
            m = re.match(r'^(\s*)([-*+]|\d+\.)\s+(.*)$', l)
            if m:
                flush()
                ordered = m.group(2)[0].isdigit()
                items = []
                while i < n:
                    mm = re.match(r'^(\s*)([-*+]|\d+\.)\s+(.*)$', lines[i])
                    if mm:
                        items.append(self.inline(mm.group(3).strip())); i += 1
                    elif lines[i].strip().startswith('>') and items:
                        items[-1] += '<div class="note">' + self.inline(lines[i].strip()[1:].strip()) + '</div>'; i += 1
                    elif lines[i].startswith('   ') and lines[i].strip() and items:
                        items[-1] += '<br>' + self.inline(lines[i].strip()); i += 1
                    else:
                        break
                tag = 'ol' if ordered else 'ul'
                out.append('<%s>%s</%s>' % (tag, ''.join('<li>%s</li>' % x for x in items), tag))
                continue
            para.append(l.rstrip('\n'))
            i += 1
        flush()
        html_out = '\n'.join(out)
        html_out = re.sub(r'<p>(\s*<br>)*\s*</p>', '', html_out)
        return html_out


def is_ascii_art(lines):
    if len(lines) < 4:
        return False
    sym = sum(len(re.findall(r'[.`_~\-=?$#|()/\\]', l)) for l in lines)
    total = sum(len(l) for l in lines) or 1
    return sym / total > 0.5


# ---------- ページの組み立て ----------
HEAD = '''<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} - 格納庫 - Project✯NEXUS</title>
    <meta name="description" content="{desc}" />
    <meta name="theme-color" content="#1e28d2" />
    <link rel="icon" href="/icon.png" />
    <meta property="og:title" content="{title} - Project✯NEXUS 格納庫" />
    <meta property="og:description" content="{desc}" />
    <meta property="og:image" content="{ogimg}" />
    <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="../../../styles.css" />
    <link rel="stylesheet" href="arsenal.css" />
    <script src="../../../scripts.js"></script>
  </head>
  <body>
    <header id="header"></header>
    <main class="ars" data-hero="{hero}">
'''
FOOT = '''      <script>
        // 外部の画像が読めない時は、壊れた画像の印を出さずに外す
        document.querySelectorAll("main.ars img").forEach(function (im) {
          function drop() { var a = im.closest("a"); (a && a.children.length === 1 ? a : im).remove(); }
          if (im.complete && im.naturalWidth === 0) drop(); else im.addEventListener("error", drop);
        });
      </script>
    </main>
    <footer id="footer"></footer>
    <div id="ui"></div>
  </body>
</html>
'''
GENERATED = '<!-- このページは source/tool/build_arsenal.py が Project-NEXUS の README から生成する。手で直さない -->\n'


def fmt_size(b):
    for u in ('B', 'KB', 'MB', 'GB'):
        if b < 1024 or u == 'GB':
            return ('%d %s' % (b, u)) if u == 'B' else ('%.1f %s' % (b, u))
        b /= 1024


def read_url_file(p):
    try:
        for line in open(p, encoding='utf-8', errors='replace'):
            if line.lower().startswith('url='):
                return line[4:].strip()
    except OSError:
        pass
    return None


def mc_plain(s):
    return re.sub(r'§.', '', s)


def collect(folder):
    path = os.path.join(SRC, folder)
    name, kind, author = parse_folder(folder)
    slug = slug_for(folder)
    kind = kind or {'abyssal-hollow': 'World', 'project-nexus': 'exe'}.get(slug, '')  # 種類が名前に無いフォルダ
    item = {'folder': folder, 'name': name, 'kind': kind, 'author': author, 'slug': slug,
            'icon': None, 'gallery': [], 'files': [], 'links': [], 'readme': None, 'summary': '', 'title': name}
    for ic in ('icon.png', 'pack.png'):
        f = os.path.join(path, ic)
        if os.path.isfile(f):
            item['icon'] = put_image(f, slug, ic)
            break
    for sub in ('gallery', 'media'):
        d = os.path.join(path, sub)
        if os.path.isdir(d):
            for f in sorted(os.listdir(d)):
                if f.lower().endswith(IMG_EXT):
                    r = put_image(os.path.join(d, f), slug, sub + '_' + f)
                    if r:
                        item['gallery'].append(r)
    for f in sorted(os.listdir(path)):
        fp = os.path.join(path, f)
        if os.path.isdir(fp) or SKIP_FILES.match(f):
            continue
        if f.lower().endswith('.url'):
            u = read_url_file(fp)
            if u and u.startswith('http'):
                item['links'].append((os.path.splitext(f)[0], u))
            continue
        item['files'].append((f, os.path.getsize(fp), REPO + '/raw/main/' + urllib.parse.quote(folder + '/' + f)))
    for rd in ('README.md', 'README.txt'):
        f = os.path.join(path, rd)
        if os.path.isfile(f):
            item['readme'] = (rd, open(f, encoding='utf-8', errors='replace').read())
            break
    mc = os.path.join(path, 'pack.mcmeta')
    if os.path.isfile(mc):
        try:
            d = json.loads(open(mc, encoding='utf-8', errors='replace').read().replace('\n"', '"'))
            item['summary'] = mc_plain(d['pack']['description']).replace('\n', ' ').strip()
        except Exception:
            pass
    if item['readme']:
        txt = item['readme'][1]
        m = re.search(r'^#\s+(.+)$', txt, re.M)
        if m:
            t = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', m.group(1))
            t = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', t).strip()
            item['title'] = t or name
        cands = [l.strip() for l in txt.split('\n')[1:]]
        pick = next((l for l in cands if re.match(r'^(説明|記憶)：', l)), None)
        if not pick:
            pick = next((l for l in cands if len(re.findall(r'[぀-ヿ一-鿿]', l)) >= 10
                         and not re.match(r'^[#<\[!|`*\-"❱>]', l) and not l.startswith('http')), '')
        if pick:
            item['pick'] = pick
            item['summary'] = re.sub(r'^(説明|記憶)：', '', re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', pick)).strip()
    if slug in SUMMARY:
        item['summary'] = SUMMARY[slug]
    return item


def item_page(it):
    md = Md(it['folder'], it['slug'])
    text = it['readme'][1] if it['readme'] else ''
    if it.get('pick') and it['slug'] not in SUMMARY:
        # 紹介文に使った行は、ページ上部に出すので本文からは外す
        text = text.replace(it['pick'], '', 1)
    body = md.render(text) if text else ''
    if getattr(md, 'first_img', None):
        it['thumb'] = md.first_img  # 一覧の画像は README の最初の画像を優先する
    if it['readme']:
        # README の最初の見出しは作品名と重なるので、本文からは外す
        body = re.sub(r'^\s*<h2>.*?</h2>\s*', '', body, count=1, flags=re.S)
        if it['readme'][0].endswith('.txt'):
            body = '<pre class="readme-txt">' + esc(it['readme'][1]) + '</pre>'
    kind = KIND_JA.get(it['kind'], it['kind'] or '作品')
    hero = 'hero-falls' if it['kind'] == 'World' else 'hero-sea'
    og = 'https://nemonowa.github.io/source/page/arsenal/' + (it['icon'] or (it['gallery'][0] if it['gallery'] else '')) if (it['icon'] or it['gallery']) else 'https://nemonowa.github.io/icon.png'
    # 見出しは一覧と同じ作品名にする（README の題は装飾文字やプロジェクト名のことがあり、一覧と食い違う）
    h = [GENERATED, HEAD.format(title=esc(it['name']), desc=esc(it['summary'] or kind), ogimg=esc(og), hero=hero)]
    h.append('      <h1>%s %s</h1>\n' % (KIND_ICON.get(it['kind'], '📦'), esc(it['name'])))
    h.append('      <p class="crumb"><a href="./">格納庫</a> › %s</p>\n' % esc(it['name']))
    h.append('      <section class="ars-head">')
    if it['icon']:
        h.append('<img class="ars-icon" src="%s" alt="">' % esc(it['icon']))
    h.append('<div><p class="ars-sum">%s</p><p class="ars-meta"><span class="tag">%s</span>%s</p></div></section>\n' % (
        esc(it['summary']), esc(kind), (' 制作：' + esc(it['author'])) if it['author'] else ''))
    acts = []
    for f, size, url in it['files']:
        acts.append('<a class="btn dl" href="%s" target="_blank" rel="noopener">⬇ %s <small>%s</small></a>' % (esc(url), esc(f), fmt_size(size)))
    for label, url in it['links']:
        acts.append('<a class="btn" href="%s" target="_blank" rel="noopener">🔗 %s</a>' % (esc(url), esc(label)))
    acts.append('<a class="btn" href="%s" target="_blank" rel="noopener">GitHub で見る</a>' % esc(REPO + '/tree/main/' + urllib.parse.quote(it['folder'])))
    h.append('      <div class="ars-actions">%s</div>\n' % ''.join(acts))
    if it['gallery'] and 'media/' not in (it['readme'][1] if it['readme'] else '') and 'gallery/' not in (it['readme'][1] if it['readme'] else ''):
        h.append('      <div class="ars-gallery">%s</div>\n' % ''.join('<a href="%s" target="_blank"><img src="%s" alt="" loading="lazy"></a>' % (esc(g), esc(g)) for g in it['gallery']))
    if body:
        h.append('      <article class="ars-body">\n%s\n      </article>\n' % body)
    else:
        h.append('      <p class="muted">この作品の説明はまだありません。</p>\n')
    h.append(FOOT)
    return ''.join(h)


def index_page(items, top_readme):
    h = [GENERATED, HEAD.format(title='格納庫', desc='Project✯NEXUS が公開している作品（ワールド・データパック・MOD・リソースパックなど）の一覧', ogimg='https://nemonowa.github.io/banner.png', hero='hero-sea').replace(
        '<title>格納庫 - 格納庫 - Project✯NEXUS</title>', '<title>格納庫 - Project✯NEXUS</title>')]
    h.append('      <h1>⚓ 格納庫【Arsenal】</h1>\n')
    h.append('      <p>Project✯NEXUS が公開している作品の一覧です。元のファイルは GitHub の <a href="%s" target="_blank" rel="noopener">nexusource/Project-NEXUS</a> にあります。</p>\n' % REPO)
    kinds = []
    for it in items:
        k = KIND_JA.get(it['kind'], it['kind'] or 'その他')
        if k not in kinds:
            kinds.append(k)
    h.append('      <div class="ars-filter" role="group" aria-label="種類で絞り込む"><button class="on" data-k="">すべて %d</button>%s</div>\n' % (
        len(items), ''.join('<button data-k="%s">%s %d</button>' % (esc(k), esc(k), sum(1 for it in items if KIND_JA.get(it['kind'], it['kind'] or 'その他') == k)) for k in kinds)))
    h.append('      <div class="ars-grid">\n')
    for it in items:
        k = KIND_JA.get(it['kind'], it['kind'] or 'その他')
        thumb = it.get('thumb') or (it['gallery'][0] if it['gallery'] else it['icon'])
        pix = ' pix' if (thumb and thumb == it['icon']) else ''
        h.append('        <a class="ars-card" href="%s.html" data-k="%s"><div class="thumb%s">%s</div><div class="cbody"><h2>%s %s</h2><p>%s</p><p class="ars-meta"><span class="tag">%s</span>%s</p></div></a>\n' % (
            it['slug'], esc(k), pix, ('<img src="%s" alt="" loading="lazy">' % esc(thumb)) if thumb else '<span class="noimg">%s</span>' % KIND_ICON.get(it['kind'], '📦'),
            KIND_ICON.get(it['kind'], '📦'), esc(it['name']), esc(it['summary'][:90] + ('…' if len(it['summary']) > 90 else '')), esc(k), (' ' + esc(it['author'])) if it['author'] else ''))
    h.append('      </div>\n')
    if top_readme:
        md = Md('', 'top')
        body = md.render(top_readme)
        # README の冒頭（バナー・題・バッジ・格納庫の表）は、このページの上の部分と重なるので外す
        cut = body.find('❱ 導入')
        if cut > 0:
            body = body[body.rfind('<h', 0, cut):]
        h.append('      <article class="ars-body ars-top">\n%s\n      </article>\n' % body)
    h.append('''      <script>
        document.querySelectorAll(".ars-filter button").forEach(function (b) {
          b.addEventListener("click", function () {
            document.querySelectorAll(".ars-filter button").forEach(function (x) { x.classList.toggle("on", x === b); });
            var k = b.dataset.k;
            document.querySelectorAll(".ars-card").forEach(function (c) { c.hidden = !!k && c.dataset.k !== k; });
          });
        });
      </script>
''')
    h.append(FOOT)
    return ''.join(h)


def main():
    if not os.path.isdir(SRC):
        sys.exit('Project-NEXUS が見つかりません: ' + SRC)
    if os.path.isdir(os.path.join(OUT, 'img')):
        shutil.rmtree(os.path.join(OUT, 'img'))
    os.makedirs(OUT, exist_ok=True)
    folders = [f for f in os.listdir(SRC) if os.path.isdir(os.path.join(SRC, f)) and not f.startswith('.')]
    order = list(SLUGS.values())
    items = sorted((collect(f) for f in folders), key=lambda it: order.index(it['slug']) if it['slug'] in order else 99)
    for it in items:
        open(os.path.join(OUT, it['slug'] + '.html'), 'w', encoding='utf-8', newline='\n').write(item_page(it))
    top = os.path.join(SRC, 'README.md')
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8', newline='\n').write(
        index_page(items, open(top, encoding='utf-8').read() if os.path.isfile(top) else ''))
    print(len(items), 'items ->', OUT)


if __name__ == '__main__':
    main()
