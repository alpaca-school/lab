#!/usr/bin/env bash
# kaou-monjoya iPhone QA を別の GitHub Pages へ初期配信する。
# 元の alpaca-school/lab の main、Pages設定、ラボ一覧、PRは一切変更しない。
set -euo pipefail

REPO="alpaca-school/kaou-monjoya-qa"
SOURCE_BRANCH="work/kaou-monjoya"

for cmd in gh git tar mktemp; do
  command -v "$cmd" >/dev/null || { echo "必要なコマンドがありません: $cmd" >&2; exit 1; }
done
gh auth status >/dev/null

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
REMOTE="$(git remote get-url origin)"
case "$REMOTE" in
  *github.com[:/]alpaca-school/lab|*github.com[:/]alpaca-school/lab.git) ;;
  *) echo "中断: origin が alpaca-school/lab ではありません: $REMOTE" >&2; exit 1 ;;
esac

# 既存のQAサイトを書き潰さないため、初回作成専用。
if gh repo view "$REPO" >/dev/null 2>&1; then
  echo "中断: $REPO はすでに存在します。更新は別途内容確認が必要です。" >&2
  exit 1
fi

git fetch origin "$SOURCE_BRANCH"
git rev-parse --verify "refs/remotes/origin/$SOURCE_BRANCH" >/dev/null

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
git archive "refs/remotes/origin/$SOURCE_BRANCH" \
  kaou-monjoya/index.html \
  kaou-monjoya/game.js \
  kaou-monjoya/game.css \
  kaou-monjoya/world3d.js \
  kaou-monjoya/chars.js \
  kaou-monjoya/bgm.js \
  kaou-monjoya/lab-core.js \
  kaou-monjoya/lab-core.css \
  kaou-monjoya/vendor/three.module.min.js \
  lab-common/lab-common.css | tar -x -C "$TMP"

# ルートからもQA画面を開けるようにする（ゲーム本体は元の階層を維持）。
cat > "$TMP/index.html" <<'HTML'
<!doctype html>
<html lang="ja"><head>
<meta charset="utf-8">
<meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0;url=./kaou-monjoya/">
<title>もんじょ屋 iPhone QA</title>
</head><body>
<p>iPhone QA用の確認ページです。</p>
<a href="./kaou-monjoya/">ゲームを開く</a>
</body></html>
HTML

# QAリポジトリへの公開であり、元のlabリポジトリにはコミットしない。
gh repo create "$REPO" --public --description "Temporary iPhone QA for kaou-monjoya (not the lab production site)"
cd "$TMP"
git init -b main >/dev/null
git add .
git -c user.name="QA Publisher" -c user.email="qa-publisher@users.noreply.github.com" commit -m "Initial kaou-monjoya iPhone QA snapshot" >/dev/null
git remote add origin "https://github.com/$REPO.git"
git push -u origin main
gh api -X POST "repos/$REPO/pages" -f 'source[branch]=main' -f 'source[path]=/'

echo
echo "GitHub Pages QA: https://alpaca-school.github.io/kaou-monjoya-qa/kaou-monjoya/"
echo "反映後にiPhone Safariで開いてください。noindex維持。ただしPublic URLです。"
echo "元の alpaca-school/lab/main は変更していません。"
