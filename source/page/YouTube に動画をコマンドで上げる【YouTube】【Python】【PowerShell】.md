---
layout: article
color: "#E5C44C"
subtitle: "§8= §6動画§8を§bコマンド§8で§dYouTube§8へ§8 ="
title: "YouTube に動画をコマンドで上げる【公式API・Python だけ・予約公開まで】"
description: "YouTube に動画をコマンドでアップロードする方法。公式の YouTube Data API と Python の標準機能だけで、登録・ログイン・非公開でのアップロード・題名の直し・予約公開までを行います。エラー 403 access_denied の直し方と、許可が7日で切れる理由も載せています。"
keywords: "YouTube,アップロード,コマンド,CLI,YouTube Data API,Python,自動化,予約公開,403,access_denied,OAuth,テストユーザー"
og_title: "YouTube に動画をコマンドで上げる：公式API・Python だけ"
og_description: "登録は最初の1回だけ。あとは1行で非公開のアップロード。つまずいた 403 の直し方も。"
image: https://nemonowa.github.io/source/asset/webp/ytcli-studio.webp
crumb: "NEXUS ／ 記録 ／ 動画"
heading: "YouTube に動画をコマンドで上げる【公式API・Python だけ・予約公開まで】"
date: 2026-12-11
author: nemo
tags: ["YouTube", "YouTube Data API", "Python", "PowerShell"]
css: disc-art
js: disc-art
ld: >-
  {"@context":"https://schema.org","@graph":[{"@type":"Article","headline":"YouTube に動画をコマンドで上げる【公式API・Python だけ・予約公開まで】","datePublished":"2026-12-11","author":{"@type":"Person","name":"nemo"},"publisher":{"@type":"Organization","name":"SoraFlete"},"inLanguage":"ja","about":["YouTube Data API","Python"]},{"@type":"HowTo","name":"YouTube に動画をコマンドでアップロードする","step":[{"@type":"HowToStep","name":"Google Cloud に登録する","text":"プロジェクトを作り、YouTube Data API v3 を有効にする。"},{"@type":"HowToStep","name":"鍵のファイルを取る","text":"種類がデスクトップ アプリのクライアントを作り、JSON をダウンロードする。"},{"@type":"HowToStep","name":"ログインする","text":"自分をテストユーザーに追加してから login を実行し、ブラウザで許可する。"},{"@type":"HowToStep","name":"上げる","text":"題名と説明を書いた一覧を用意し、check で点検して upload を実行する。"}]},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"エラー 403 access_denied が出てログインできない","acceptedAnswer":{"@type":"Answer","text":"アプリがテスト中で、ログインするアカウントがテストユーザーに入っていない。Google Auth Platform の「対象」でテストユーザーに追加すると通る。"}},{"@type":"Question","name":"1日に何本まで上げられる？","acceptedAnswer":{"@type":"Answer","text":"API の既定の上限は1日100本。太平洋時間の午前0時に戻る。"}}]}]}
---
{% raw %}
<div class="gallery" id="g" tabindex="0" aria-label="画面と動画">
  <figure><img src="/source/asset/webp/ytcli-g2.webp" alt="youtube_cli.py で動画を上げた PowerShell の画面" loading="lazy"><figcaption>1行打って、終わるのを待つ</figcaption></figure>
  <figure><img src="/source/asset/webp/ytcli-g3.webp" alt="YouTube Studio のコンテンツの一覧に入った動画" loading="lazy"><figcaption>YouTube Studio に入った</figcaption></figure>
  <figure><img src="/source/asset/webp/ytcli-g1.webp" alt="上げた動画の1コマ" loading="lazy"><figcaption>上げた動画の1コマ</figcaption></figure>
</div>

<div class="gnav"><button type="button" id="prev" aria-label="前の画像">‹</button><button type="button" id="next" aria-label="次の画像">›</button></div>

<nav class="toc" aria-label="目次"><b>目次</b>
  <ol>
    <li><a href="#what">ブラウザを開かずに上げる</a></li>
    <li><a href="#prep">準備編</a>：<a href="#flow">流れ</a>／<a href="#one">道具を取る</a>／<a href="#s1">Google への登録</a>／<a href="#s4">ログイン</a></li>
    <li><a href="#up">アップロード編</a>：<a href="#s5">一覧を書く</a>／<a href="#s6">上げる</a></li>
    <li><a href="#adv">応用編</a>：<a href="#edit">題名の直し</a>／<a href="#publish">予約公開</a></li>
    <li><a href="#ref">参考</a></li>
  </ol>
</nav>

<section id="what" markdown="1">

## ブラウザを開かずに上げる

同じ曲をキャラを替えて歌わせた動画を、20本以上まとめて上げることになりました。<span class="mc-aqua mc-bold">YouTube Studio</span> で1本ずつ題名と説明を貼るのは大変なので、コマンドで上げる道具を作りました。

使うのは <span class="mc-aqua mc-bold">YouTube Data API</span> です。YouTube が公式に出している、プログラムから動画を上げたり直したりするための窓口で、無料で使えます。道具は Python のファイル1つで、追加のライブラリは要りません。

最初の1回だけ、Google への登録とログインが要ります。そこが一番つまずくので、画面つきで書きます。

</section>

準備編
{:.part #prep}

<section id="flow" markdown="1">

## 流れ

<figure class="flow"><svg viewBox="0 0 640 486" role="img" aria-label="プロジェクトを作る、API を有効にする、アプリと鍵を作る、ログインする、一覧を書く、上げる、の順に進む">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<g font-family="inherit" fill="currentColor"><a href="#s1" class="fl"><rect x="60" y="10" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="34" text-anchor="middle" font-size="14">1. プロジェクトを作る</text><text x="210" y="52" text-anchor="middle" font-size="12" fill="var(--dim)">Google Cloud</text></a><line x1="210" y1="66" x2="210" y2="90" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s2" class="fl"><rect x="60" y="92" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="116" text-anchor="middle" font-size="14">2. API を有効にする</text><text x="210" y="134" text-anchor="middle" font-size="12" fill="var(--dim)">YouTube Data API v3</text></a><line x1="210" y1="148" x2="210" y2="172" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s3" class="fl"><rect x="60" y="174" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="198" text-anchor="middle" font-size="14">3. アプリと鍵を作る</text><text x="210" y="216" text-anchor="middle" font-size="12" fill="var(--dim)">JSON をダウンロード</text></a><line x1="210" y1="230" x2="210" y2="254" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s4" class="fl"><rect x="60" y="256" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="280" text-anchor="middle" font-size="14">4. ログインする</text><text x="210" y="298" text-anchor="middle" font-size="12" fill="var(--dim)">ブラウザで1回だけ許可</text></a><line x1="210" y1="312" x2="210" y2="336" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><rect x="410" y="256" width="200" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/><text x="510" y="280" text-anchor="middle" font-size="14">テストユーザーに足す</text><text x="510" y="298" text-anchor="middle" font-size="12" fill="var(--dim)">エラー 403 が出た時</text><line x1="360" y1="274" x2="408" y2="274" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><line x1="410" y1="296" x2="362" y2="296" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s5" class="fl"><rect x="60" y="338" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="362" text-anchor="middle" font-size="14">5. 一覧を書く</text><text x="210" y="380" text-anchor="middle" font-size="12" fill="var(--dim)">題名・説明・タグ</text></a><line x1="210" y1="394" x2="210" y2="418" stroke="currentColor" stroke-width="1.2" marker-end="url(#ah)"/><a href="#s6" class="fl"><rect x="60" y="420" width="300" height="56" rx="8" fill="none" stroke="var(--acc)" stroke-width="2"/><text x="210" y="444" text-anchor="middle" font-size="14">6. 上げる</text><text x="210" y="462" text-anchor="middle" font-size="12" fill="var(--dim)">非公開で入る</text></a></g></svg>
<figcaption>四角を押すとその手順へ飛ぶ。</figcaption></figure>

1〜3 は Google の画面での登録、4 からは <span class="mc-aqua mc-bold">PowerShell</span> での作業です。2回目からは 5 と 6 だけになります。

## 道具を取る {#one}

<div class="codebox"><button class="copy" type="button" data-for="k1">Copy</button>
<pre id="k1">irm https://nemonowa.github.io/source/asset/py/youtube_cli.py -OutFile youtube_cli.py</pre></div>

<details class="src"><summary>youtube_cli.py の全文を見る（252行）</summary>
  <div class="codebox"><button class="copy" type="button" data-for="kpy">Copy</button>
<pre id="kpy">"""YouTube の公式 API で、動画のアップロードと管理をする CLI（Python だけで動く）。
アップロードは必ず非公開。公開・予約公開は publish で別に行う（--yes が無ければ予定を表示するだけ）。
認証用のファイルは C:\\Users\\&lt;名前&gt;\\.youtube-cli\\ に置く（client_secret.json は自分で置く。token.json は login が作る。どちらも人に渡さない）。

使い方:
  python youtube_cli.py login                      # 最初の1回。ブラウザで許可する
  python youtube_cli.py whoami                     # どのチャンネルにつながっているか
  python youtube_cli.py check   一覧.json          # 送る前の点検（通信しない）
  python youtube_cli.py upload  一覧.json [--only 文字] [--limit 本数]   # 非公開で上げる。上げた物は飛ばす
  python youtube_cli.py list    [--limit 50]       # 自分の動画の一覧
  python youtube_cli.py edit    一覧.json [--only 文字]   # 上げた動画の題名・説明・タグを一覧に合わせる
  python youtube_cli.py publish 動画ID [動画ID…] [--at 2026-12-20T18:00:00+09:00] [--unlisted] [--yes]
一覧.json: {"defaults": {…}, "videos": [{"file", "title", "description", "tags": [], "thumbnail", "playlist", "category": "10", "synthetic": false}]}
  ファイルの場所は一覧.json からの相対でもよい。playlist は再生リストの ID。上げた記録は 一覧.uploaded.json に残る。"""
import argparse, base64, datetime, hashlib, http.server, json, mimetypes, os, secrets, sys, time, urllib.error, urllib.parse, urllib.request, webbrowser

HOME = os.environ.get("YTCLI_HOME") or os.path.join(os.path.expanduser("~"), ".youtube-cli")
API = os.environ.get("YTCLI_API", "https://www.googleapis.com")      # 試験の時だけ差し替える
SECRET, TOKEN = os.path.join(HOME, "client_secret.json"), os.path.join(HOME, "token.json")
SCOPE = "https://www.googleapis.com/auth/youtube"
CHUNK = 16 * 1024 * 1024   # 256KB の倍数


def die(msg): sys.exit("エラー: " + msg)

def save(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=1)
    os.replace(tmp, path)

def load(path):
    with open(path, encoding="utf-8-sig") as f: return json.load(f)

def client():
    if not os.path.exists(SECRET): die(f"認証用のファイルが無い: {SECRET}")
    c = load(SECRET)
    if "installed" not in c: die("client_secret.json が「デスクトップ アプリ」用ではない")
    return c["installed"]

def form(url, data):
    try:
        with urllib.request.urlopen(urllib.request.Request(url, urllib.parse.urlencode(data).encode()), timeout=60) as r: return json.load(r)
    except urllib.error.HTTPError as e:
        why = json.loads(e.read() or b"{}").get("error", "")
        die(f"ログインの処理に失敗（{e.code} {why}）" + ("。許可が切れている。login をやり直す" if why == "invalid_grant" else ""))

def token():
    if not os.path.exists(TOKEN): die("まだログインしていない。login を先に")
    t = load(TOKEN)
    if t.get("expires", 0) &lt; time.time() + 120:
        c = client()
        n = form(c["token_uri"], {"client_id": c["client_id"], "client_secret": c["client_secret"], "refresh_token": t["refresh_token"], "grant_type": "refresh_token"})
        t.update(n, expires=time.time() + n["expires_in"]); save(TOKEN, t)
    return t["access_token"]

def send(method, url, body=None, headers=None, tries=6):
    """通信の失敗と 5xx は間を空けてやり直す。戻り値 (番号, ヘッダ, 本文)。308 は続きを送る合図"""
    for k in range(tries):
        req = urllib.request.Request(url, body, {"Authorization": "Bearer " + token(), **(headers or {})}, method=method)
        try:
            with urllib.request.urlopen(req, timeout=300) as r: return r.status, r.headers, r.read()
        except urllib.error.HTTPError as e:
            data = e.read()
            if e.code == 308: return 308, e.headers, data
            if e.code &lt; 500 and e.code != 429:
                try: err = json.loads(data)["error"]; why = err["errors"][0].get("reason", "") + " " + err["message"]
                except Exception: why = data[:300].decode("utf-8", "replace")
                raise RuntimeError(f"{e.code} {why}")
        except (urllib.error.URLError, OSError): pass
        if k == tries - 1: raise RuntimeError("通信に失敗（やり直しの回数を超えた）")
        time.sleep(min(60, 2 ** k))

def api(method, path, query, body=None):
    d = json.dumps(body).encode() if body is not None else None
    _, _, data = send(method, f"{API}/youtube/v3/{path}?{urllib.parse.urlencode(query)}", d, {"Content-Type": "application/json"} if d else None, tries=1 if method == "POST" else 6)
    return json.loads(data) if data else {}


def login(a):
    c = client(); got = {}; state = secrets.token_urlsafe(24); verifier = secrets.token_urlsafe(64)
    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
            ok = q.get("state") == state and ("code" in q or "error" in q)
            if ok: got.update(q)
            self.send_response(200 if ok else 404); self.send_header("Content-Type", "text/html; charset=utf-8"); self.end_headers()
            if ok: self.wfile.write(("許可できました。この画面は閉じてかまいません。" if "code" in q else "許可されませんでした。").encode())
        def log_message(self, *x): pass
    srv = http.server.HTTPServer(("127.0.0.1", 0), H); srv.timeout = 5; back = f"http://127.0.0.1:{srv.server_port}"
    url = c["auth_uri"] + "?" + urllib.parse.urlencode({
        "client_id": c["client_id"], "redirect_uri": back, "response_type": "code", "scope": SCOPE, "access_type": "offline", "prompt": "consent select_account",
        "state": state, "code_challenge": base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode(), "code_challenge_method": "S256"})
    print("ブラウザで、アップロード先のチャンネルのアカウントを選んで許可してください（10分まで待ちます）。開かない時はこの URL を開く:\n" + url, flush=True)
    webbrowser.open(url); end = time.time() + 600
    while not got and time.time() &lt; end: srv.handle_request()
    if "code" not in got: die("許可されなかった: " + got.get("error", "時間切れ"))
    t = form(c["token_uri"], {"client_id": c["client_id"], "client_secret": c["client_secret"], "code": got["code"], "code_verifier": verifier, "redirect_uri": back, "grant_type": "authorization_code"})
    if "refresh_token" not in t: die("長く使える許可が返らなかった。login をやり直す")
    t["expires"] = time.time() + t["expires_in"]; save(TOKEN, t); whoami(a)

def me():
    it = api("GET", "channels", {"part": "snippet,contentDetails", "mine": "true"}).get("items")
    if not it: die("このアカウントにはチャンネルが無い。login で別のアカウントを選ぶ")
    return it[0]

def whoami(a):
    c = me(); print(f"チャンネル: {c['snippet']['title']}（{c['snippet'].get('customUrl', '')} {c['id']}）")


def videos(a):
    d = load(a.list); root = os.path.dirname(os.path.abspath(a.list)); out = []
    for v in d["videos"]:
        v = {**d.get("defaults", {}), **v}
        for k in ("file", "thumbnail"):
            if v.get(k): v[k] = os.path.normpath(os.path.join(root, v[k]))
        if not a.only or a.only in v["title"] or a.only in v["file"]: out.append(v)
    return out

def problems(vs):
    bad, seen = [], set()
    for v in vs:
        n = v.get("title") or v["file"]; tags = v.get("tags", [])
        if not v.get("title") or len(v["title"]) &gt; 100: bad.append(f"{n}: 題名は1〜100文字（今 {len(v.get('title', ''))}）")
        if len(v.get("description", "").encode()) &gt; 5000: bad.append(f"{n}: 説明文が長すぎる")
        if any(c in v.get("title", "") + v.get("description", "") for c in "&lt;&gt;"): bad.append(f"{n}: 題名と説明文に &lt; &gt; は使えない")
        if sum(len(t) + (2 if " " in t else 0) for t in tags) + max(0, len(tags) - 1) &gt; 500: bad.append(f"{n}: タグが合計500文字を超える")
        if not os.path.isfile(v["file"]): bad.append(f"{n}: 動画が無い {v['file']}")
        if v.get("thumbnail") and not os.path.isfile(v["thumbnail"]): bad.append(f"{n}: サムネイルが無い {v['thumbnail']}")
        if v["file"] in seen: bad.append(f"{n}: 同じ動画が2回ある")
        seen.add(v["file"])
    return bad

def check(a):
    vs = videos(a); bad = problems(vs)
    for v in vs: print(f"{os.path.getsize(v['file']) / 1e6:7.0f}MB  {v['title']}" if os.path.isfile(v["file"]) else f"    なし  {v['title']}")
    print(f"{len(vs)} 本。" + ("問題なし" if not bad else "直す所:\n" + "\n".join(bad)))
    if bad: sys.exit(1)

def snippet(v): return {"title": v["title"], "description": v.get("description", ""), "tags": v.get("tags", []), "categoryId": str(v.get("category", "10")), "defaultLanguage": "ja"}

def put_video(v, session, remember):
    """続きから送れる方式。session があれば前に途中で止まった所から送る"""
    size = os.path.getsize(v["file"]); pos = 0
    if session:
        try:
            st, h, data = send("PUT", session, b"", {"Content-Range": f"bytes */{size}"})
            if st != 308: return json.loads(data)["id"]
            pos = int(h["Range"].split("-")[1]) + 1 if h.get("Range") else 0; print(f"  続きから（{pos * 100 // size}%）")
        except RuntimeError: session = None   # 期限切れ。はじめから
    if not session:
        body = {"snippet": snippet(v), "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": bool(v.get("synthetic", False))}}
        _, h, _ = send("POST", f"{API}/upload/youtube/v3/videos?uploadType=resumable&amp;part=snippet,status&amp;notifySubscribers=false", json.dumps(body).encode(),
                       {"Content-Type": "application/json; charset=utf-8", "X-Upload-Content-Length": str(size), "X-Upload-Content-Type": mimetypes.guess_type(v["file"])[0] or "video/mp4"})
        session = h["Location"]; remember(session)
    with open(v["file"], "rb") as f:
        fails = 0
        while True:
            f.seek(pos); b = f.read(CHUNK)
            try: st, h, data = send("PUT", session, b, {"Content-Range": f"bytes {pos}-{pos + len(b) - 1}/{size}"}, tries=1)
            except RuntimeError as e:
                fails += 1
                if fails &gt; 6 or not str(e).startswith("通信"): raise
                time.sleep(min(60, 2 ** fails)); st, h, data = send("PUT", session, b"", {"Content-Range": f"bytes */{size}"})   # どこまで届いたか聞く
            else: fails = 0
            if st != 308: return json.loads(data)["id"]
            pos = int(h["Range"].split("-")[1]) + 1 if h.get("Range") else 0
            print(f"  {pos * 100 // size}%", flush=True)

def upload(a):
    vs = videos(a); bad = problems(vs)
    if bad: die("先に直す:\n" + "\n".join(bad))
    book = os.path.splitext(os.path.abspath(a.list))[0] + ".uploaded.json"; done = load(book) if os.path.exists(book) else {}
    c = me(); print("上げる先:", c["snippet"]["title"]); n = 0; failed = 0
    for v in vs:
        key = os.path.basename(v["file"]); e = done.setdefault(key, {}); mark = [os.path.getsize(v["file"]), int(os.path.getmtime(v["file"]))]
        if e.get("channel", c["id"]) != c["id"]: die(f"{key} は別のチャンネルに上げた記録がある")
        if not e.get("id"):
            if a.limit and n &gt;= a.limit: break
            print("上げる:", v["title"], flush=True); n += 1
            try: e["id"] = put_video(v, e.get("session") if e.get("mark") == mark else None, lambda s: (e.update(session=s, mark=mark, channel=c["id"]), save(book, done)))
            except RuntimeError as x:
                print("  失敗:", x); failed += 1
                if "quota" in str(x).lower() or "uploadLimit" in str(x): print("今日の上限。明日また同じコマンドで続きから"); break
                continue
            e.pop("session", None); e["title"] = v["title"]; save(book, done); print(f"  非公開で上げた: https://youtu.be/{e['id']}", flush=True)
        elif e.get("mark") != mark: print("注意: 上げた後に動画が変わっている（上げ直さない）:", key)
        try:
            if v.get("thumbnail") and not e.get("thumbnail"):
                with open(v["thumbnail"], "rb") as f: send("POST", f"{API}/upload/youtube/v3/thumbnails/set?videoId={e['id']}&amp;uploadType=media", f.read(), {"Content-Type": mimetypes.guess_type(v["thumbnail"])[0] or "image/png"})
                e["thumbnail"] = True; save(book, done)
            if v.get("playlist") and not e.get("playlist"):
                api("POST", "playlistItems", {"part": "snippet"}, {"snippet": {"playlistId": v["playlist"], "resourceId": {"kind": "youtube#video", "videoId": e["id"]}}}); e["playlist"] = True; save(book, done)
        except RuntimeError as x: print("  サムネイルか再生リストに失敗（もう一度 upload で続きをする）:", x); failed += 1
    print(f"新しく上げた試み {n} 本・失敗 {failed}")
    if failed: sys.exit(1)

def edit(a):
    book = os.path.splitext(os.path.abspath(a.list))[0] + ".uploaded.json"; done = load(book) if os.path.exists(book) else {}
    for v in videos(a):
        i = done.get(os.path.basename(v["file"]), {}).get("id")
        if not i: continue
        cur = api("GET", "videos", {"part": "snippet", "id": i})["items"][0]["snippet"]; new = snippet(v)
        if all(cur.get(k, [] if k == "tags" else "") == x for k, x in new.items()): continue
        api("PUT", "videos", {"part": "snippet"}, {"id": i, "snippet": {**{k: cur[k] for k in ("defaultAudioLanguage",) if k in cur}, **new}}); print("直した:", v["title"])

def list_(a):
    up = me()["contentDetails"]["relatedPlaylists"]["uploads"]; page, left = "", a.limit or 50
    while left &gt; 0:
        q = {"part": "contentDetails", "playlistId": up, "maxResults": min(50, left)}
        if page: q["pageToken"] = page
        r = api("GET", "playlistItems", q); ids = [x["contentDetails"]["videoId"] for x in r.get("items", [])]; left -= len(ids)
        for x in api("GET", "videos", {"part": "snippet,status,statistics", "id": ",".join(ids)}).get("items", []) if ids else []:
            print(x["id"], {"private": "非公開", "public": "公開", "unlisted": "限定公開"}[x["status"]["privacyStatus"]], "予約 " + x["status"]["publishAt"] if x["status"].get("publishAt") else "", x["statistics"].get("viewCount", 0), "回", x["snippet"]["title"])
        page = r.get("nextPageToken", "")
        if not page or not ids: break

def publish(a):
    when = None
    if a.at:
        try: when = datetime.datetime.fromisoformat(a.at)
        except ValueError: die("日時の形が違う（例 2026-12-20T18:00:00+09:00）")
        if when.tzinfo is None: die("日時に +09:00 を付ける")
        if when &lt;= datetime.datetime.now(datetime.timezone.utc): die("予約の日時が過ぎている")
        if a.unlisted: die("予約できるのは公開だけ")
    c = me(); items = {x["id"]: x for k in range(0, len(a.ids), 50) for x in api("GET", "videos", {"part": "snippet,status", "id": ",".join(a.ids[k:k + 50])}).get("items", [])}
    miss = [i for i in a.ids if i not in items]
    if miss: die("見つからない: " + " ".join(miss))
    what = f"{a.at} に公開を予約" if when else "限定公開にする" if a.unlisted else "今すぐ公開"
    for x in items.values():
        if x["snippet"]["channelId"] != c["id"]: die("自分の動画ではない: " + x["id"])
        if when and x["status"]["privacyStatus"] != "private": die("予約できるのは非公開の動画だけ: " + x["id"])
        print(f"{what}: {x['snippet']['title']}（{x['id']}）")
    if not a.yes: print("まだ何もしていない。このとおり行うなら --yes を付ける"); return
    for x in items.values():
        s = {k: x["status"][k] for k in ("embeddable", "license", "publicStatsViewable", "selfDeclaredMadeForKids", "containsSyntheticMedia") if k in x["status"]}
        s.update({"privacyStatus": "private", "publishAt": when.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")} if when else {"privacyStatus": "unlisted" if a.unlisted else "public"})
        api("PUT", "videos", {"part": "status"}, {"id": x["id"], "status": s}); print("できた:", x["id"])


def main():
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = ap.add_subparsers(dest="cmd", required=True)
    for n, f in (("login", login), ("whoami", whoami), ("check", check), ("upload", upload), ("edit", edit), ("list", list_), ("publish", publish)):
        p = sp.add_parser(n); p.set_defaults(fn=f)
        if n in ("check", "upload", "edit"): p.add_argument("list"); p.add_argument("--only")
        if n in ("upload", "list"): p.add_argument("--limit", type=int)
        if n == "publish": p.add_argument("ids", nargs="+"); p.add_argument("--at"); p.add_argument("--unlisted", action="store_true"); p.add_argument("--yes", action="store_true")
    a = ap.parse_args()
    try: a.fn(a)
    except RuntimeError as e: die(str(e))

if __name__ == "__main__": main()</pre></div>
  </details>

`irm`（Invoke-RestMethod）でファイルを取り、今いるフォルダに保存します。自分のチャンネルを操作する道具なので、中身を読んでから使ってください。

手元の環境は、<span class="mc-light_purple mc-bold">Windows 11</span> と <span class="mc-light_purple mc-bold">Python 3.14.7</span> です。ほかの OS では試していません。

### 1. プロジェクトを作る {#s1}

[プロジェクトの作成](https://console.cloud.google.com/projectcreate)を開き、名前を付けて「作成」を押します。名前は自由です。

<figure class="shot"><img src="/source/asset/webp/ytcli-project.webp" alt="Google Cloud の新しいプロジェクトの画面" loading="lazy"><figcaption>プロジェクト名を入れて「作成」</figcaption></figure>

<details class="trap"><summary>⚠️ 別の Google アカウントで開いている</summary>
    <p>ブラウザで複数のアカウントにログインしていると、最初にログインしたほうで開きます。作ったはずのプロジェクトが見えず、「追加のアクセス権が必要です」と出ます。</p>
    <p class="fix">右上のアイコンで切り替える。URL の末尾に <code>authuser=1</code> を付けると、2つ目のアカウントで開く。</p></details>

### 2. API を有効にする {#s2}

[YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com) を開き、作ったプロジェクトを選んで「有効にする」を押します。下のように「API が有効です」と出れば<span class="mc-green">済み</span>です。

<figure class="shot"><img src="/source/asset/webp/ytcli-api.webp" alt="YouTube Data API v3 の画面。API が有効ですと出ている" loading="lazy"><figcaption>有効にした後の画面</figcaption></figure>

### 3. アプリと鍵を作る {#s3}

自分用の道具でも、Google からは「アプリ」として扱われます。[Google Auth Platform](https://console.cloud.google.com/auth/overview) で次の順に進めます。

1. 「開始」を押し、アプリ名とメールアドレスを入れる。対象は「外部」を選びました。
2. 「対象」の「テストユーザー」で「Add users」を押し、チャンネルを持っている自分のアカウントを足す。
3. 「クライアント」の「クライアントを作成」で、種類を「デスクトップ アプリ」にして作る。
4. 出てきた JSON をダウンロードする。

<figure class="shot"><img src="/source/asset/webp/ytcli-client.webp" alt="OAuth クライアント ID の作成画面" loading="lazy"><figcaption>「アプリケーションの種類」で「デスクトップ アプリ」を選ぶ</figcaption></figure>

ダウンロードした JSON は、`client_secret.json` という名前にして、ホームの `.youtube-cli` フォルダへ置きます。

<div class="codebox"><button class="copy" type="button" data-for="k2">Copy</button>
<pre id="k2">mkdir $HOME\.youtube-cli
move $HOME\Downloads\client_secret_*.json $HOME\.youtube-cli\client_secret.json</pre></div>

<details class="trap"><summary>⚠️ JSON を人に渡さない</summary>
    <p>この JSON と、次のログインでできる <code>token.json</code> は、合わせるとチャンネルを操作できる鍵になります。</p>
    <p class="fix">チャットに貼らない、git に入れない。許可を取り消す時は <a href="https://myaccount.google.com/permissions">Google アカウントの権限の画面</a>から外す。</p></details>

### 4. ログインする {#s4}

<div class="codebox"><button class="copy" type="button" data-for="k3">Copy</button>
<pre id="k3">python youtube_cli.py login</pre></div>

ブラウザが開くので、チャンネルを持っているアカウントを選んで許可します。「確認されていません」という警告が出たら、自分で作ったアプリなので、そのまま進みます。終わると、つながったチャンネルの名前が出ます。

<details class="trap"><summary>⚠️ 「アクセスをブロック」エラー 403: access_denied</summary>
    <p>最初のログインはこの画面で<span class="mc-red">止まりました</span>。待っても直りません。アプリが「テスト中」の間は、テストユーザーに入れたアカウントしかログインできないためです。アプリを作った本人でも、足していなければ止められます。</p>
    <figure class="shot"><img src="/source/asset/webp/ytcli-blocked.webp" alt="アクセスをブロック。エラー 403 access_denied の画面" loading="lazy"><figcaption>アカウント名は消してあります</figcaption></figure>
    <p class="fix">「対象」の「テストユーザー」に自分を足して、<code>login</code> をやり直す。これで<span class="mc-green">通りました</span>。</p></details>

<details class="trap"><summary>⚠️ テスト中のままだと、許可が7日で切れる</summary>
    <p>対象が「外部」で「テスト中」のアプリは、ログインの許可が<span class="mc-gold">7日</span>で切れると<a href="https://developers.google.com/identity/protocols/oauth2#expiration">公式の説明</a>にあります。切れたら <code>login</code> をやり直します。</p>
    <figure class="shot"><img src="/source/asset/webp/ytcli-audience.webp" alt="Google Auth Platform の対象の画面。テスト中で、アプリを公開のボタンが押せない" loading="lazy"><figcaption>「アプリを公開」が灰色で押せない</figcaption></figure>
    <p class="fix">「アプリを公開」を押すとテスト中ではなくなる。灰色で押せない時は、ボタンの下に出ているとおり「ブランディング」の入力が足りていない。私はまだ公開しておらず、テスト中のまま使っています。</p></details>

</section>

アップロード編
{:.part #up}

<section id="upload" markdown="1">

## 動画を上げる

### 5. 一覧を書く {#s5}

上げる動画の題名や説明を、`youtube.json` に書きます。何本でも並べられます。説明文の改行は `\n` です。

<div class="codebox"><button class="copy" type="button" data-for="k4">Copy</button>
<pre id="k4">{
  "defaults": { "category": "10" },
  "videos": [
    {
      "file": "動画1.mp4",
      "title": "1本目の題名",
      "description": "説明の1行目\n説明の2行目",
      "tags": ["MMD", "合成音声"]
    }
  ]
}</pre></div>

<table class="stack">
    <thead><tr><th>項目</th><th>意味</th></tr></thead>
    <tbody>
      <tr><td class="n">defaults</td><td>全部の動画に共通の値。動画ごとに書けば、そちらが優先</td></tr>
      <tr><td class="n">file</td><td>動画の場所。一覧のファイルから見た場所でよい</td></tr>
      <tr><td class="n">title</td><td><span class="mc-gold">100文字</span>まで。<code>&lt;</code> と <code>&gt;</code> は使えない</td></tr>
      <tr><td class="n">category</td><td>10 は音楽。書かなければ 10</td></tr>
      <tr><td class="n">thumbnail</td><td>サムネイルの画像（任意）</td></tr>
      <tr><td class="n">playlist</td><td>入れる再生リストの ID（任意）</td></tr>
    </tbody>
  </table>

送る前に点検します。題名の長さやファイルの有無を調べるだけで、通信はしません。

<div class="codebox"><button class="copy" type="button" data-for="k5">Copy</button>
<pre id="k5">python youtube_cli.py check youtube.json</pre></div>

<figure class="shot"><img src="/source/asset/webp/ytcli-check.webp" alt="whoami と check と list を実行した画面" loading="lazy"><figcaption>つながっているチャンネル・点検・今ある動画の一覧</figcaption></figure>

### 6. 上げる {#s6}

<div class="codebox"><button class="copy" type="button" data-for="k6">Copy</button>
<pre id="k6">python youtube_cli.py upload youtube.json --limit 1</pre></div>

<figure class="shot"><img src="/source/asset/webp/ytcli-upload.webp" alt="upload を実行した画面。97% まで進み、非公開で上げたと出ている" loading="lazy"><figcaption>割合が進み、最後に動画の URL が出る</figcaption></figure>

<span class="mc-gold">103MB</span>・<span class="mc-gold">1分31秒</span>の動画が、<span class="mc-gold">約1分半</span>で上がりました（手元の回線）。`--limit 1` は1本だけ上げる指定で、外すと一覧の残りを全部上げます。

必ず<span class="mc-green">非公開</span>で上がるようにしてあります。API は公開の設定を書かないと「公開」で上げてしまうので、道具の側で固定しました。

<figure class="shot"><img src="/source/asset/webp/ytcli-studio.webp" alt="YouTube Studio のコンテンツの一覧。上げた動画が非公開で入っている" loading="lazy"><figcaption>YouTube Studio で見た所。非公開で入っている</figcaption></figure>

上げた動画は `youtube.uploaded.json` に記録され、同じコマンドをもう一度打っても二重には上がりません。途中で通信が切れた時は、届いた所から続きを送ります。再開は、手元に作った試験用のサーバーで途中を切って確かめました。

<details class="qa"><summary>1日に何本まで上げられる？</summary><p>API の既定の上限は1日<span class="mc-gold">100本</span>です。太平洋時間の午前0時、日本時間だと16時か17時に戻ります（<a href="https://developers.google.com/youtube/v3/determine_quota_cost">公式の説明</a>）。</p></details>

<details class="qa"><summary>審査を受けていないと、公開できないのでは？</summary><p>以前はそうでした。2020年7月28日より後に作ったプロジェクトから上げた動画は、審査を通すまで非公開に固定されていました。この制限は <span class="mc-gold">2026年11月2日</span>に無くなっています（<a href="https://developers.google.com/youtube/v3/revision_history">公式の変更履歴</a>）。古い記事には前の説明が残っています。</p></details>

</section>

応用編
{:.part #adv}

<section id="advanced" markdown="1">

## 題名や説明を後から直す {#edit}

一覧を書き直して `edit` を打つと、上げた動画の題名・説明・タグを一覧に合わせます。変わっていない動画には触りません。

<div class="codebox"><button class="copy" type="button" data-for="k7">Copy</button>
<pre id="k7">python youtube_cli.py edit youtube.json</pre></div>

## 公開と予約公開 {#publish}

<div class="codebox"><button class="copy" type="button" data-for="k8">Copy</button>
<pre id="k8">python youtube_cli.py publish 動画ID --at 2026-12-20T18:00:00+09:00
python youtube_cli.py publish 動画ID --at 2026-12-20T18:00:00+09:00 --yes</pre></div>

`--yes` を付けるまでは、何をするかを表示するだけです。1行目で予定を見て、合っていれば2行目を打ちます。`--at` を外すと、その場で公開します。

`edit` と `publish` は試験用のサーバーで動かしただけで、本物のチャンネルではまだ使っていません。

<table class="stack">
    <thead><tr><th>コマンド</th><th>すること</th></tr></thead>
    <tbody>
      <tr><td class="n">login</td><td>ブラウザで許可する。最初の1回と、許可が切れた時</td></tr>
      <tr><td class="n">whoami</td><td>つながっているチャンネルを表示</td></tr>
      <tr><td class="n">check</td><td>送る前の点検</td></tr>
      <tr><td class="n">upload</td><td>非公開で上げる。<code>--only 文字</code> で題名を絞れる</td></tr>
      <tr><td class="n">list</td><td>自分の動画の一覧</td></tr>
      <tr><td class="n">edit</td><td>題名・説明・タグを一覧に合わせる</td></tr>
      <tr><td class="n">publish</td><td>公開・限定公開・予約公開</td></tr>
    </tbody>
  </table>

</section>

<section id="ref" markdown="1">

## 参考

<ul class="credits">
    <li><a href="https://developers.google.com/youtube/v3/docs/videos/insert">YouTube Data API：videos.insert</a>（動画を上げる）</li>
    <li><a href="https://developers.google.com/youtube/v3/guides/using_resumable_upload_protocol">YouTube Data API：途中から再開できるアップロード</a></li>
    <li><a href="https://developers.google.com/youtube/v3/determine_quota_cost">YouTube Data API：1日の上限</a></li>
    <li><a href="https://developers.google.com/youtube/v3/revision_history">YouTube Data API：変更履歴</a></li>
    <li><a href="https://developers.google.com/identity/protocols/oauth2">Google の OAuth 2.0 の説明</a>（許可が切れる条件）</li>
    <li>画像の動画：楽曲 Nyanyanyanyanyanyanya!（daniwellP 様）、モーション R.two 様、背景 ゆづき 様、モデル ふらすこ式風きりたん、歌 東北きりたん（NEUTRINO）</li>
  </ul>

</section>
{% endraw %}
