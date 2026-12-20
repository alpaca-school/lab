"""lab_mobile_qa（アルパカすく〜るラボ共通ツール）をそのまま使い、ゲームを自動で最後までプレイする "eval" 手順だけ足して実行する薄いラッパー。
使い方: python3 qa/run_mobile_qa.py /path/to/lab_mobile_qa.py [lab_mobile_qa.pyの引数...]
  例) python3 qa/run_mobile_qa.py /tmp/mqa/lab_mobile_qa.py qa/shizuku.steps.json --out /tmp/qa-out
ツール本体は書き換えず、実行時に "eval" 手順（JSを実行して終わるまで待つ）を差し込む。
"""
import sys, runpy, tempfile, os
src = open(sys.argv[1], encoding='utf-8').read()
needle = '                if "wait" in st:'
assert needle in src, 'lab_mobile_qa.py の形が想定と違います'
src = src.replace(needle, '                if "eval" in st:\n                    await page.evaluate(st["eval"])\n' + needle, 1)
tmp = os.path.join(tempfile.mkdtemp(), 'lab_mobile_qa_eval.py'); open(tmp, 'w', encoding='utf-8').write(src)
sys.argv = [tmp] + sys.argv[2:]
runpy.run_path(tmp, run_name='__main__')
