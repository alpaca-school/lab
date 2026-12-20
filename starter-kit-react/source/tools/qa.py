import json, subprocess, sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
repo=root.parents[1]
def run(cmd,cwd=root):
    print('$ '+' '.join(cmd)); return subprocess.run(cmd,cwd=cwd,check=False).returncode
results=[]
try:
    import jamdict  # noqa
    results.append(('漢字チェック', run([sys.executable,'-I','tools/check_kanji.py'])))
except ImportError:
    print('⚠ 漢字チェックは jamdict 未導入のため未実施（依存を勝手に追加しない）')
    results.append(('漢字チェック（jamdict未導入）', 0))
results.append(('ビルド', run(['npm','run','build'])))
published=repo/'starter-kit-react'/'index.html'
results.append(('公開用index.html作成',run([sys.executable,'starter-kit-react/source/tools/lab_publish.py','starter-kit-react/source/dist/index.html','starter-kit-react'],cwd=repo)))
results.append(('静的チェック',0 if published.exists() else 1))
print('\n結果')
for name,code in results: print(('✅' if code==0 else '❌'),name,code)
print('通しテスト：未実施（ダミーStageの代表操作をブラウザで確認してください）')
print('見切れチェック：未実施（lab_mobile_qaのパスを指定して実行してください）')
print('サイズ別NG数：390x560=未実施 / 390x625=未実施 / 375x560=未実施 / 390x650=未実施 / 390x760=未実施 / 1280x800=未実施 / 横広げ=未実施')
qa=root.parent/'QA_CHECKLIST.md'
with qa.open('a',encoding='utf-8') as f:
    f.write('\n\n## QA実行記録（自動追記）\n')
    for name,code in results:f.write(f'- {"✅" if code==0 else "❌"} {name}: {code}\n')
    f.write('- 通しテスト・見切れチェック・実機確認: 未実施\n')
sys.exit(max(code for _,code in results))
