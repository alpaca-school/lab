#!/usr/bin/env python3
"""lab_release.py v1.0 — ゲーム公開の定型手順をまとめる（承認の関門は飛ばさない）。
使い方（リポジトリ直下で、作業ブランチにいる状態から）:
  python3 tools/lab_release.py check <game>            … 公開前の点検（main取り込み済みか／差分がゲームのフォルダだけか／共通CSS／静的チェック）。何も書き換えない
  python3 tools/lab_release.py pr <game> --title 題 [--body 本文]   … 点検に通ったらpushしてPRを作る（REST API。GraphQL不要）
  python3 tools/lab_release.py wait <sha>              … そのコミットのチェックが終わるまで待ち、結果を表示（既定25分まで）
  python3 tools/lab_release.py merge <PR番号> --sha <レビュー済みの先頭SHA> --approved   … 期待SHA一致・チェック成功・--approved がそろった時だけマージ
やらないこと: 人の承認の代行（--approved は人が公開を承認した後にだけ付ける）、Sheetsの行の書き込み、公開サイトの確認（別手順: alpaca-lab-release）。
"""
import argparse, json, re, subprocess, sys, time

def sh(*a, check=True):
    r = subprocess.run(a, capture_output=True, text=True)
    if check and r.returncode: sys.exit(f"失敗: {' '.join(a)}\n{r.stderr.strip() or r.stdout.strip()}")
    return r.stdout.strip()

def repo():
    m = re.search(r'github\.com[:/](.+?)(\.git)?$', sh('git', 'remote', 'get-url', 'origin'))
    if not m: sys.exit('origin のGitHubリポジトリが分かりません')
    return m.group(1)

def checks(sha):
    d = json.loads(sh('gh', 'api', f'repos/{repo()}/commits/{sha}/check-runs'))
    return [(c['name'], c['status'], c['conclusion']) for c in d['check_runs']]

def preflight(game):
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', game): sys.exit('ゲームのフォルダ名が不正です')
    ng = []
    sh('git', 'fetch', '-q', 'origin', 'main')
    if sh('git', 'status', '--porcelain'): ng.append('未コミットの変更があります（コミットしてから実行）')
    if subprocess.run(['git', 'merge-base', '--is-ancestor', 'origin/main', 'HEAD']).returncode:
        ng.append('origin/main を取り込んでいません（git merge origin/main）')
    files = sh('git', 'diff', '--name-only', 'origin/main...HEAD').splitlines()
    other = [f for f in files if not f.startswith(game + '/')]
    if not files: ng.append('main との差分がありません')
    if other: ng.append('ゲームのフォルダ以外の変更があります: ' + ', '.join(other[:8]))
    try: html = open(f'{game}/index.html', encoding='utf-8').read()
    except OSError: ng.append(f'{game}/index.html がありません'); html = ''
    if html and not re.search(r'href="\.\./lab-common/lab-common\.css', html):
        ng.append('共通CSSの読み込みがありません（tools/lab_publish.py で入れられます）')
    r = subprocess.run(['node', 'tools/lab_static_check.mjs', '--changed', 'origin/main'], capture_output=True, text=True)
    if r.returncode: ng.append('静的構造チェックに失敗:\n' + r.stdout[-800:])
    return files, ng

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    for n in ('check', 'pr'):
        p = sub.add_parser(n); p.add_argument('game')
    sub.choices['pr'].add_argument('--title', required=True); sub.choices['pr'].add_argument('--body', default='')
    w = sub.add_parser('wait'); w.add_argument('sha'); w.add_argument('--max-min', type=int, default=25)
    m = sub.add_parser('merge'); m.add_argument('pr'); m.add_argument('--sha', required=True); m.add_argument('--approved', action='store_true')
    a = ap.parse_args()

    if a.cmd in ('check', 'pr'):
        files, ng = preflight(a.game)
        print(f'差分 {len(files)} ファイル（{a.game}/ のみが正）')
        if ng: sys.exit('点検NG:\n- ' + '\n- '.join(ng))
        print('点検OK')
        if a.cmd == 'check': return
        br = sh('git', 'branch', '--show-current')
        if br in ('main', ''): sys.exit('作業ブランチ上で実行してください（main直は不可）')
        sh('git', 'push', '-q', '-u', 'origin', br)
        url = sh('gh', 'api', f'repos/{repo()}/pulls', '-f', f'title={a.title}', '-f', f'head={br}', '-f', 'base=main', '-f', f'body={a.body}', '--jq', '.html_url')
        print('PR作成:', url, '\n先頭SHA:', sh('git', 'rev-parse', 'HEAD'))
    elif a.cmd == 'wait':
        end = time.time() + a.max_min * 60
        while True:
            cs = checks(a.sha)
            busy = [c for c in cs if c[1] != 'completed']
            if cs and not busy: break
            if time.time() > end: sys.exit('待ち時間切れ。チェック: ' + str(cs))
            time.sleep(20)
        for n, s, c in cs: print(f'{c:10} {n}')
        sys.exit(0 if all(c[2] == 'success' for c in cs) else 1)
    elif a.cmd == 'merge':
        if not a.approved: sys.exit('--approved がありません。人の公開承認の後にだけ付けてください。マージしません')
        head = sh('gh', 'api', f'repos/{repo()}/pulls/{a.pr}', '--jq', '.head.sha')
        if head != a.sha: sys.exit(f'期待SHAと不一致（PR先頭 {head[:8]} / 指定 {a.sha[:8]}）。レビュー済みの版ではないためマージしません')
        cs = checks(head)
        if not cs or any(c[2] != 'success' for c in cs): sys.exit('チェックが全て成功していません: ' + str(cs))
        out = sh('gh', 'api', f'repos/{repo()}/pulls/{a.pr}/merge', '-X', 'PUT', '-f', f'sha={head}', '-f', 'merge_method=merge', '--jq', '.sha+" "+(.merged|tostring)')
        print('マージ:', out, '\n次: Pagesビルド成功の確認 → 公開URL確認 → カタログ行（alpaca-lab-release）')

main()
