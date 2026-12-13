# 命名：search_console
# 説明：Search Console の画面から書き出した zip（CSV）を読み、順位が 8〜20 位のページを直す手がかりの一覧にする。
# 説明：Google Cloud も鍵も使わない。標準ライブラリだけで動く。
# 書き出し方：検索パフォーマンス → 期間を選ぶ → 右上「エクスポート」→「CSV をダウンロード」（zip のまま渡す）。
#   全体：絞り込みなしで書き出した zip → 8〜20 位のページの一覧
#   ページごと：「＋新規 → ページ」でそのページに絞って書き出した zip → タイトル・H1・最初の段落に無い検索語
#   python _tools/search_console.py               （ダウンロードの一番新しい書き出しを読む）
#   python _tools/search_console.py <zip か CSV のフォルダ> [...]   （複数まとめて渡せる。結果は ~/.nemonowa_gsc/ にも保存）
import csv, datetime, html, io, os, re, sys, urllib.request, zipfile

D = os.path.join(os.path.expanduser('~'), '.nemonowa_gsc')

def tables(src):
    """zip かフォルダの中の CSV を {ファイル名: 行の一覧} で返す"""
    out = {}
    if os.path.isdir(src):
        for f in os.listdir(src):
            if f.lower().endswith('.csv'): out[f] = open(os.path.join(src, f), encoding='utf-8-sig').read()
    else:
        z = zipfile.ZipFile(src)
        for f in z.namelist():
            if f.lower().endswith('.csv'): out[os.path.basename(f)] = z.read(f).decode('utf-8-sig')
    return {f: list(csv.reader(io.StringIO(t))) for f, t in out.items()}

def num(s):
    s = s.replace(',', '').replace('%', '').strip()
    try: return float(s)
    except ValueError: return 0.0

def pick(T, *heads):
    """先頭の列名に heads のどれかを含む表（ページ・クエリ・フィルタ）"""
    for f, rows in T.items():
        if rows and any(h in rows[0][0] for h in heads): return rows
    return None

def cols(head):
    """クリック・表示・順位の列番号（日本語と英語の画面に対応）"""
    ix = lambda *w: next(i for i, h in enumerate(head) if any(x in h for x in w))
    return ix('クリック', 'Clicks'), ix('表示回数', 'Impressions'), ix('掲載順位', 'Position')

def page_filter(T):
    """ページで絞り込んだ書き出しなら、その URL"""
    for rows in T.values():
        for r in rows[1:]:
            if len(r) >= 2 and ('ページ' in r[0] or 'Page' in r[0]):
                m = re.search(r'https?://\S+', r[1])
                if m: return m.group(0)
    return None

def page_text(url):
    try:
        with urllib.request.urlopen(url, timeout=30) as r: s = r.read().decode('utf-8', 'replace')
    except Exception: return '', ''
    g = lambda p: (lambda m: html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() if m else '')(re.search(p, s, re.S))
    return g(r'<title>(.*?)</title>'), g(r'<h1[^>]*>(.*?)</h1>') + ' ' + g(r'<p[^>]*>(.*?)</p>')

def main(srcs):
    out = []
    for src in srcs:
        T = tables(src); pf = page_filter(T)
        pages, queries = pick(T, 'ページ', 'Top pages', 'Page'), pick(T, 'クエリ', 'Top queries', 'Quer')
        if pf and queries:
            c, i, p = cols(queries[0]); title, head = page_text(pf); low = (title + ' ' + head).lower()
            miss = [r for r in queries[1:] if r[0].lower() not in low]
            miss.sort(key=lambda r: -num(r[i]))
            out += ['## %s' % pf, '- 今のタイトル：%s' % (title or '（取れず）'),
                    '- タイトル・H1・最初の段落に無い検索語（表示の多い順）：', '']
            out += ['  - %s（表示 %d・クリック %d・%.1f 位）' % (r[0], num(r[i]), num(r[c]), num(r[p])) for r in miss[:15]] or ['  - なし']
            out.append('')
        elif pages:
            c, i, p = cols(pages[0])
            cand = sorted((r for r in pages[1:] if 8 <= num(r[p]) <= 20), key=lambda r: -num(r[i]))
            out += ['# 順位 8〜20 位のページ（%s）' % os.path.basename(src), '',
                    '表示回数の多い順。上から順に、ページで絞り込んだ書き出しを作って渡すと、足りない検索語が出る。', '']
            out += ['%d. %s（表示 %d・クリック %d・%.1f 位）' % (n + 1, r[0], num(r[i]), num(r[c]), num(r[p])) for n, r in enumerate(cand[:20])] or ['8〜20 位のページはありません。']
            out.append('')
        else:
            out += ['（%s：ページかクエリの表が見つからない）' % src, '']
    text = '\n'.join(out); print(text)
    os.makedirs(D, exist_ok=True); fn = os.path.join(D, 'report_%s.md' % datetime.date.today())
    open(fn, 'w', encoding='utf-8').write(text); print('保存：', fn)

if __name__ == '__main__':
    a = sys.argv[1:]
    if not a:   # 指定が無ければ、ダウンロードの中で一番新しい Search Console の書き出し
        dl = os.path.join(os.path.expanduser('~'), 'Downloads')
        zs = sorted((os.path.join(dl, f) for f in os.listdir(dl) if f.lower().endswith('.zip')), key=os.path.getmtime, reverse=True)
        a = [z for z in zs if (lambda T: pick(T, 'ページ', 'Top pages', 'Page') or pick(T, 'クエリ', 'Top queries', 'Quer'))(tables(z))][:1]
        if not a: sys.exit('ダウンロードに Search Console の書き出し（zip）が見つかりません。検索パフォーマンス →「エクスポート」→「CSV をダウンロード」で作ってください。')
        print('読む物：', a[0])
    for f in a:
        if not os.path.exists(f): sys.exit('見つかりません：%s' % f)
    main(a)
