"""入口（/index.html）を作る。

元は source/page/LINK of NEXUS three.js版【Web】.html。three.js・音・アイコンを中に埋め込み、
この HTML 1つで動くようにして index.html に書く。元を直したら、これを走らせ直す。
  python source/tool/build_index.py
"""
import base64, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / 'source/page/LINK of NEXUS three.js版【Web】.html'
OUT = ROOT / 'index.html'

def data(path, mime):
    return f'data:{mime};base64,' + base64.b64encode((ROOT / path).read_bytes()).decode()

s = SRC.read_text(encoding='utf-8')
head = '''<!-- 名称：The NEXUS Anchor (Internet：ウェブページ) -->
<!-- 説明：Project-NEXUSの一般公開可能な情報を発信する艦外通信網であり最外殻機構。 -->
<!-- 著作：Creat by nemo. Copyright © SoraFlete. All Rights Reserved. -->
<!-- 生成物：source/tool/build_index.py が「LINK of NEXUS three.js版【Web】.html」から作る。手で直さない。three.js・音・アイコンを埋め込み、この HTML 1つで動く。 -->
'''
s = head + s[s.index('<!DOCTYPE html>'):]
rep = [
    ('<title>LINK of NEXUS（three.js 版）</title>', '''<title>LINK of NEXUS</title>
<meta property="og:image" content="https://nemonowa.github.io/icon.png">
<meta property="og:title" content="NEXUS異空旅団｜逓信観測局">
<meta property="og:description" content="The Official Web-Site for Project✯NEXUS. Copyright © SoraFlete. All Rights Reserved.">'''),
    ('<link rel="icon" href="/icon.png">', f'<link rel="icon" href="{data("icon.png", "image/png")}">'),
    ('https://unpkg.com/three@0.160.0/build/three.module.js', data('source/asset/js/three.module.js', 'text/javascript')),
    ('src="../asset/dive.mp3"', f'src="{data("source/asset/dive.mp3", "audio/mpeg")}"'),
    ('src="../asset/bubble.mp3"', f'src="{data("source/asset/bubble.mp3", "audio/mpeg")}"'),
]
for a, b in rep:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
n = s.count("'/nexus.html'")
assert n >= 2
s = s.replace("'/nexus.html'", "'https://nemonowa.github.io/nexus.html'")
assert not re.search(r'(src|href)="(\.\./|/)[^"]', s)
OUT.write_text(s, encoding='utf-8', newline='\n')
print(OUT, len(s.encode()) // 1024, 'KB')
