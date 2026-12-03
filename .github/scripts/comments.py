# 名称：最近のコメントの書き出し
# 説明：GitHub Discussions（コメント欄・掲示板）の最近のコメントを source/data/comments.json に書き出す。
# 説明：.github/workflows/comments.yml から、コメントが付いた時などに呼ばれる。GH_TOKEN が要る。
import json, os, re, urllib.request

REPO_OWNER, REPO_NAME = os.environ.get("GITHUB_REPOSITORY", "nemonowa/nemonowa.github.io").split("/")
SITE = "https://nemonowa.github.io"
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "source", "data", "comments.json")
KEEP = 60

Q = """query($o:String!,$n:String!){repository(owner:$o,name:$n){discussions(first:30,orderBy:{field:UPDATED_AT,direction:DESC}){nodes{
  title url body createdAt isAnswered category{name}
  author{login avatarUrl}
  comments(last:15){nodes{url createdAt bodyText isMinimized author{login avatarUrl}
    replies(last:10){nodes{url createdAt bodyText isMinimized author{login avatarUrl}}}}}}}}}"""


def gql():
    req = urllib.request.Request("https://api.github.com/graphql",
                                 data=json.dumps({"query": Q, "variables": {"o": REPO_OWNER, "n": REPO_NAME}}).encode(),
                                 headers={"Authorization": "Bearer " + os.environ["GH_TOKEN"], "Content-Type": "application/json"})
    data = json.load(urllib.request.urlopen(req))
    if "errors" in data:
        raise SystemExit(json.dumps(data["errors"], ensure_ascii=False))
    return data["data"]["repository"]["discussions"]["nodes"]


def where_of(d):
    """コメントの付いた場所（サイトのページ）と、その表示名・分類。"""
    t, cat = d["title"].strip(), d["category"]["name"]
    m = re.fullmatch(r"(NEO|FB)-(\d+)", t)
    if m:
        page = "bug" if m.group(1) == "NEO" else "feedback"
        return f"{SITE}/source/page/{page}/#{t}", t, "バグ" if page == "bug" else "要望・報告"
    if re.fullmatch(r"W-[0-9a-f]+", t):
        return f"{SITE}/source/page/worlds/#{t}", t, "配布ワールド"
    m = re.fullmatch(r"update-(.+)", t)
    if m:
        return f"{SITE}/source/page/updates/#{m.group(1)}", "更新情報 " + m.group(1), "更新情報"
    if t == "雑談" and cat == "General":
        return f"{SITE}/source/page/board/#chat", "雑談", "雑談"
    if cat == "Announcements":  # giscus がページごとに作るスレッド
        url = re.search(re.escape(SITE) + r"[^\s)\"'<>]*", d.get("body") or "")
        path = t.lstrip("/")
        href = url.group(0) if url else f"{SITE}/{path}"
        head = re.search(r"^#\s+(.+)$", d.get("body") or "", re.M)
        name = head.group(1).strip() if head else path.rsplit("/", 1)[-1]
        name = re.sub(r"\s*-\s*(TUSB NEO 攻略wiki.*|Project✯NEXUS)$", "", name)
        group = "wiki" if "/tusbneo/" in href else "格納庫" if "/arsenal/" in href else "記事"
        return href, name, group
    return d["url"], t, "サイトから" if cat == "サイトから" else "掲示板"


def person(n):
    a = n.get("author") or {}
    return a.get("login") or "（退会したユーザー）", a.get("avatarUrl") or ""


def excerpt(s, n=140):
    s = re.sub(r"<!--.*?-->", "", s or "", flags=re.S)
    s = re.sub(r"\s+", " ", s).strip()
    return s if len(s) <= n else s[:n - 1] + "…"


items = []
for d in gql():
    href, name, group = where_of(d)
    if d["category"]["name"] != "Announcements" and not re.fullmatch(r"(NEO|FB)-\d+|W-[0-9a-f]+|update-.+|雑談", d["title"].strip()):
        who, av = person(d)  # 掲示板の話題そのもの（最初の書き込み）
        items.append({"at": d["createdAt"], "author": who, "avatar": av, "text": excerpt(re.sub(r"[#*`>_]", "", d.get("body") or "")),
                      "url": d["url"], "where": href, "title": name, "group": group})
    for c in d["comments"]["nodes"]:
        for x in [c] + c["replies"]["nodes"]:
            if x["isMinimized"]:
                continue  # 運営が非表示にしたコメントは載せない
            who, av = person(x)
            items.append({"at": x["createdAt"], "author": who, "avatar": av, "text": excerpt(x["bodyText"]),
                          "url": x["url"], "where": href, "title": name, "group": group})

items.sort(key=lambda c: c["at"], reverse=True)
items = items[:KEEP]
old = {}
if os.path.exists(OUT):
    old = json.load(open(OUT, encoding="utf-8"))
if old.get("comments") == items:
    print("変化なし"); raise SystemExit
updated = items[0]["at"] if items else old.get("updatedAt")
json.dump({"version": 1, "updatedAt": updated, "comments": items}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(items), "件を書き出した")
