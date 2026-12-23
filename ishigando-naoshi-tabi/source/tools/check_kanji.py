#!/usr/bin/env python3
"""ふりがな・漢字の学年チェック（第2版 §12.2）。
使い方: python3 -I tools/check_kanji.py   （source/ で実行。jamdict と jamdict-data が必要）
決まり: 画面に出る漢字は、小学5年生までなら「漢字《かな》」でルビ付き。6年生以上はひらがな。
例外: 石敢當（核になる語）、古波蔵の「蔵」（地名・固有名詞）。書名・記事名（SOURCES の title）、ゲームの絵として描く字（行に kanji-ok）。
結果: NG があれば一覧を出して終了コード1。"""
import re, sys, glob
from jamdict import Jamdict

EXCEPT = set('敢當蔵')         # 核になる語：石敢當／地名（固有名詞）：古波蔵の「蔵」
KANJI = re.compile(r'[\u4e00-\u9fff々]')
j = Jamdict()
grade = {}
def g(ch):
    if ch not in grade:
        r = j.lookup(ch, lookup_chars=True)
        gr = r.chars[0].grade if r.chars else None
        grade[ch] = int(gr) if gr not in (None, '') else None
    return grade[ch]

ng = []
def strip_comments(line):
    line = re.sub(r'/\*.*?\*/', '', line)
    line = re.sub(r'(^|\s)//.*$', '', line)
    return line

for f in sorted(glob.glob('src/*.js') + glob.glob('src/*.jsx')):
    in_sources = False
    for n, raw in enumerate(open(f, encoding='utf-8'), 1):
        if 'export const SOURCES' in raw: in_sources = True
        if raw.lstrip().startswith('title:') and in_sources: continue   # 書名・記事名は原題のまま
        if raw.lstrip().startswith('url:'): continue
        if 'kanji-ok' in raw: continue
        line = strip_comments(raw)
        if not KANJI.search(line): continue
        # ルビ付きの塊と、ルビの無い漢字を分ける
        for m in re.finditer(r'([\u4e00-\u9fff々]+)《([^》]+)》', line):
            for ch in m.group(1):
                gr = g(ch)
                if ch in EXCEPT: continue
                if gr is None or gr > 5: ng.append((f, n, ch, f'学年{gr}（6年生以上）にルビ'))
            if not re.fullmatch(r'[ぁ-んァ-ヶー・]+', m.group(2)): ng.append((f, n, m.group(2), 'ルビがひらがな・カタカナではない'))
        rest = re.sub(r'([\u4e00-\u9fff々]+)《([^》]+)》', '', line)
        for ch in KANJI.findall(rest):
            ng.append((f, n, ch, 'ルビなし'))

if ng:
    print(f'NG {len(ng)}件')
    for f, n, ch, why in ng: print(f'  {f}:{n}  「{ch}」 {why}')
    sys.exit(1)
print('OK: 画面の漢字はすべて 5年生まで＋ルビ（例外：石敢當・古波蔵の蔵）')
