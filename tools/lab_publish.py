#!/usr/bin/env python3
"""lab_publish.py v1.0 — ビルドしたゲームをラボの置き場へ入れる（共通CSSの1行を自動で入れる）。
使い方（リポジトリ直下で）:
  python3 tools/lab_publish.py <ビルド済みindex.html> <ゲームのフォルダ名>
例:
  python3 tools/lab_publish.py ../obaa-no-irezumi/app/dist/index.html obaa-no-irezumi
やること: コピー → <head> に lab-common.css が無ければ追加（何度実行しても1行だけ）→ 静的構造チェック。
再ビルドのたびに消える問題（2026-12-06）への対策。ラボ一覧への掲載・Sheets行は別手順（alpaca-lab-release）。
"""
import re, shutil, subprocess, sys, pathlib

TAG = '<link rel="stylesheet" href="../lab-common/lab-common.css?v=20261204">'
if len(sys.argv) != 3: sys.exit(__doc__)
src, name = pathlib.Path(sys.argv[1]), sys.argv[2]
if not src.is_file(): sys.exit(f'見つかりません: {src}')
if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', name): sys.exit('フォルダ名は英小文字・数字・ハイフンのみ')
dst = pathlib.Path(name); dst.mkdir(exist_ok=True)
html = src.read_text(encoding='utf-8')
if not re.search(r'href="\.\./lab-common/lab-common\.css', html):
    html = re.sub(r'(<head[^>]*>)', lambda m: m.group(1) + '\n' + TAG, html, count=1)
    if TAG not in html: sys.exit('<head> が見つからず、共通CSSを入れられませんでした')
    print('共通CSSの読み込みを追加しました')
(dst / 'index.html').write_text(html, encoding='utf-8')
print(f'{dst}/index.html を書き出しました')
sys.exit(subprocess.call(['node', 'tools/lab_static_check.mjs']))
