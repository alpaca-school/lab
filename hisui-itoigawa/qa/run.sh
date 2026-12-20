#!/usr/bin/env bash
# ひすいのつぶ 一括チェック／PR／CI待ち
#   qa/run.sh check             ビルド → 静的構造チェック → 通しQA(4サイズ) → 秘密/個人情報の文字列確認
#   qa/run.sh pr --approved     PR作成→CI待ち（佐渡山さんの承認後のみ。--approved なしは実行しない）
# 前提: リポジトリ clone 内で実行 / node_modules は NODE_MODULES で指定 / gh と playwright が使えること
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"; REPO="$(cd "$HERE/.." && pwd)"; NAME="$(basename "$HERE")"
cmd="${1:-check}"; shift || true
case "$cmd" in
check)
  echo "== 1/4 ビルド"; cd "$HERE"
  if [ -n "${NODE_MODULES:-}" ] && [ ! -e node_modules ]; then ln -s "$NODE_MODULES" node_modules; trap 'rm -f "$HERE/node_modules"' EXIT; fi
  node build.mjs
  echo "== 2/4 静的構造チェック"; cd "$REPO"; node tools/lab_static_check.mjs
  echo "== 3/4 通しQA（390x760/650/560, 1280x800）"
  PORT=$(python3 -c 'import socket;s=socket.socket();s.bind(("",0));print(s.getsockname()[1])')
  python3 -m http.server "$PORT" --directory "$REPO" >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null; rm -f "$HERE/node_modules"' EXIT; sleep 1
  QA_URL="http://localhost:$PORT/$NAME/index.html" python3 "$HERE/qa/playthrough.py"
  echo "== 4/4 秘密・個人情報の文字列"; cd "$HERE"
  if grep -rInE "(ghp_|github_pat_|sk-[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|BEGIN (RSA|PRIVATE)|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,})" --exclude-dir=node_modules --exclude-dir=qa --exclude=game.js --exclude=icon.svg . ; then echo "** 要確認 **"; exit 1; fi
  echo "OK: すべて通過（実機確認は別）" ;;
pr)
  [ "${1:-}" = "--approved" ] || { echo "佐渡山さんの承認後に --approved を付けて実行してください"; exit 2; }
  BR="$(git -C "$REPO" branch --show-current)"; [ "$BR" != main ] || { echo "main では実行しません"; exit 2; }
  git -C "$REPO" diff --quiet && git -C "$REPO" diff --cached --quiet || { echo "未コミットの変更があります"; exit 2; }
  SHA="$(git -C "$REPO" rev-parse HEAD)"
  PR=$(gh api repos/alpaca-school/lab/pulls -f title="$NAME: ${PR_TITLE:-更新}" -f head="$BR" -f base=main -f body="${PR_BODY:-WORKLOG参照。承認済み。}" --jq .number)
  echo "PR #$PR head=$SHA"
  for i in $(seq 1 40); do
    out=$(gh api "repos/alpaca-school/lab/commits/$SHA/check-runs" --jq '[.check_runs[]|"\(.name)=\(.conclusion // .status)"]|join(" ")')
    echo "[$i] $out"; case "$out" in *failure*) echo "** CI失敗 **"; exit 1;; esac
    [ -n "$out" ] && ! echo "$out" | grep -qE "queued|in_progress" && { echo "CI成功。マージは別途（sha=$SHA を確認して）"; exit 0; }
    sleep 15; done; echo "CI待ちタイムアウト"; exit 1 ;;
*) echo "usage: qa/run.sh check | pr --approved"; exit 2 ;;
esac
