# 名称：tusbneo_ehp（攻略wiki のモブの表を「実効HP」中心の形へ直す）
# 使い方：python source/tool/tusbneo_ehp.py
#   source/page/tusbneo/ の各 HTML のモブの表で、HP・防御・耐性の列を実効HP の1列にまとめ（内訳はセルの中に小さく書く）、
#   近接攻撃・弓はハード（このマップの規定の難易度）の値だけにする。既に直した表は触らない（何度実行してもよい）。
#   生成元（Anatomische Tabellen/TUSB NEO 攻略wiki/_生成スクリプト/build_wiki.py）も同じ形に直してあるので、作り直した時は不要。
import os, re, glob

ROOT = os.path.join(os.path.dirname(__file__), '..', 'page', 'tusbneo')
OLD_HEAD = ['名前', '元の種類', 'HP', '防御・耐性', '実効HP', '近接攻撃', '弓', '速さ', '装備', '効果', '配置数']
NOTE_NEW = ('<li><b>実効HP</b>：1回10ダメージの攻撃を何回分受けきれるかを、ダメージの量に直した値。下の小さな字が内訳：'
            'HP（基本値＋装備・属性・体力増強の補正。出現時のHPが最大より少ない時は（最大…））、<span class="abs">+N</span> は金ハート（緩衝体力：AbsorptionAmount と衝撃吸収）、'
            '防具値・防具強度（装備の補正込み）、軽減はダメージ軽減エンチャントの合計（最大20）、<b class="res">耐性×0.2</b> は耐性の効果で受けるダメージにかかる倍率（耐性5以上で×0＝倒せない）。</li>'
            '<li><b>近接攻撃・弓</b>：このマップの規定の難易度（ハード）の値。</li>')

def cells(row):
    return re.findall(r'<td>(.*?)</td>', row, flags=re.S)

def hard_only(c):
    # 「5<small>／ハード7.5</small>…」→「7.5…」
    return re.sub(r'^[^<]*<small>／ハード([^<]*)</small>', r'\1', c, count=1)

def ehp_cell(hp, df, ehp):
    parts = ['HP' + hp.replace('<span class="abs">+', '<span class="abs"> 金ハート+')]
    d = re.sub(r'<br>', ' ', df).strip()
    if d and d != '－':
        d = d.replace('<b class="res">×', '<b class="res">耐性×')
        parts.append(d)
    head = ehp.strip() or '<b class="res">無敵</b>'
    return f'<b>{head}</b><br><small class="ehp">{" ".join(parts)}</small>'

def fix_table(m):
    tbl = m.group(0)
    head = re.findall(r'<th>(.*?)</th>', tbl[:tbl.find('</thead>')])
    if head[:len(OLD_HEAD)] != OLD_HEAD:
        return tbl
    new_head = ['名前', '元の種類', '実効HP', '近接攻撃（ハード）', '弓（ハード）'] + head[7:]
    tbl = re.sub(r'<thead>.*?</thead>', '<thead><tr>' + ''.join(f'<th>{h}</th>' for h in new_head) + '</tr></thead>', tbl, count=1, flags=re.S)
    def fix_row(r):
        c = cells(r.group(1))
        if len(c) < 7:
            return r.group(0)
        c = c[:2] + [ehp_cell(c[2], c[3], c[4]), hard_only(c[5]), hard_only(c[6])] + c[7:]
        return '<tr>' + ''.join(f'<td>{x}</td>' for x in c) + '</tr>'
    body_at = tbl.find('<tbody>')
    return tbl[:body_at] + re.sub(r'<tr>(.*?)</tr>', fix_row, tbl[body_at:], flags=re.S)

def fix_note(t):
    t = re.sub(r'<li><b>HP</b>：.*?</li><li><b>防御・耐性</b>：.*?</li><li><b>実効HP</b>：.*?</li>', NOTE_NEW, t, count=1, flags=re.S)
    t = re.sub(r'<li><b>近接攻撃</b>：(.*?)左がノーマル、右がハード（×1.5）。</li>', r'<li><b>近接攻撃</b>：\1</li>', t, count=1, flags=re.S)
    return t

n = 0
for f in glob.glob(os.path.join(ROOT, '*.html')):
    t = open(f, encoding='utf-8').read()
    u = fix_note(re.sub(r'<table class="sortable mob">.*?</table>', fix_table, t, flags=re.S))
    if u != t:
        open(f, 'w', encoding='utf-8', newline='\n').write(u); n += 1
print(n, 'files updated')
