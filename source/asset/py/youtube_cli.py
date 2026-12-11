"""YouTube の公式 API で、動画のアップロードと管理をする CLI（Python だけで動く）。
アップロードは必ず非公開。公開・予約公開は publish で別に行う（--yes が無ければ予定を表示するだけ）。
認証用のファイルは C:\\Users\\<名前>\\.youtube-cli\\ に置く（client_secret.json は自分で置く。token.json は login が作る。どちらも人に渡さない）。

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
    if t.get("expires", 0) < time.time() + 120:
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
            if e.code < 500 and e.code != 429:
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
    while not got and time.time() < end: srv.handle_request()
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
        if not v.get("title") or len(v["title"]) > 100: bad.append(f"{n}: 題名は1〜100文字（今 {len(v.get('title', ''))}）")
        if len(v.get("description", "").encode()) > 5000: bad.append(f"{n}: 説明文が長すぎる")
        if any(c in v.get("title", "") + v.get("description", "") for c in "<>"): bad.append(f"{n}: 題名と説明文に < > は使えない")
        if sum(len(t) + (2 if " " in t else 0) for t in tags) + max(0, len(tags) - 1) > 500: bad.append(f"{n}: タグが合計500文字を超える")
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
        _, h, _ = send("POST", f"{API}/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status&notifySubscribers=false", json.dumps(body).encode(),
                       {"Content-Type": "application/json; charset=utf-8", "X-Upload-Content-Length": str(size), "X-Upload-Content-Type": mimetypes.guess_type(v["file"])[0] or "video/mp4"})
        session = h["Location"]; remember(session)
    with open(v["file"], "rb") as f:
        fails = 0
        while True:
            f.seek(pos); b = f.read(CHUNK)
            try: st, h, data = send("PUT", session, b, {"Content-Range": f"bytes {pos}-{pos + len(b) - 1}/{size}"}, tries=1)
            except RuntimeError as e:
                fails += 1
                if fails > 6 or not str(e).startswith("通信"): raise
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
            if a.limit and n >= a.limit: break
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
                with open(v["thumbnail"], "rb") as f: send("POST", f"{API}/upload/youtube/v3/thumbnails/set?videoId={e['id']}&uploadType=media", f.read(), {"Content-Type": mimetypes.guess_type(v["thumbnail"])[0] or "image/png"})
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
    while left > 0:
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
        if when <= datetime.datetime.now(datetime.timezone.utc): die("予約の日時が過ぎている")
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

if __name__ == "__main__": main()
