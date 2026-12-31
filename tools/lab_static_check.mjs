// ラボ 静的構造チェック（ブラウザ不要・数秒）。GitHub Actions の「静的構造チェック」から実行する。
// 使い方: node tools/lab_static_check.mjs        … 全ゲームページを検査
//         node tools/lab_static_check.mjs --changed <base-ref>  … 変更・新規のページを先頭に表示
// 失敗時は「何が足りないか」を項目ごとに、対象ファイル名つきで表示する。
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const SKIP = new Set(['node_modules', 'test-results', 'qa', 'lab-common', 'playwright-report', 'tools', 'starter-kit', 'shared']);
// ゲームフォルダの中の、ソース・テスト用フォルダ（公開ページではない）
const NESTED_SKIP = new Set(['source', 'src', 'node_modules', 'qa', 'test-results']);
const RULES = [
  ['共通CSSがありません', /href="\.\.\/lab-common\/lab-common\.css(\?[^"]*)?"/, '<head> に <link rel="stylesheet" href="../lab-common/lab-common.css?v=20261204"> を追加（tools/lab_publish.py が自動で入れます）'],
  ['viewport 指定がありません', /<meta[^>]+name=["']viewport["']/i, '<meta name="viewport" content="width=device-width,initial-scale=1"> を追加', true],
  ['文字コード指定がありません', /<meta[^>]+charset/i, '<meta charset="utf-8"> を追加', true],
  ['<title> がありません', /<title>[^<]+<\/title>/, '<title> にゲーム名を入れる', true],
];

const dirs = fs.readdirSync(ROOT, { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('.') && !SKIP.has(d.name));
let pages = [], deep = [];
for (const d of dirs) {
  const walk = (dir, depth) => {
    for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      const rel = `${dir}/${e.name}`;
      if (e.isDirectory() && !e.name.startsWith('.') && !NESTED_SKIP.has(e.name)) walk(rel, depth + 1);
      else if (e.name.endsWith('.html')) (depth === 1 ? pages : deep).push(rel);
    }
  };
  walk(d.name, 1);
}
pages.sort();

let changed = new Set();
const i = process.argv.indexOf('--changed');
if (i > 0) {
  try { execSync(`git diff --name-only --diff-filter=AM ${process.argv[i + 1]}...HEAD`, { encoding: 'utf8' }).split('\n').forEach(f => f && changed.add(f)); } catch {}
}
pages.sort((a, b) => (changed.has(b) ? 1 : 0) - (changed.has(a) ? 1 : 0) || a.localeCompare(b));

const problems = [];
const warns = [];
for (const [title, re, fix, warnOnly] of RULES) {
  const miss = pages.filter(p => !re.test(fs.readFileSync(path.join(ROOT, p), 'utf8')));
  if (miss.length) (warnOnly ? warns : problems).push({ title, fix, files: miss });
}
// ルビ「漢字《かな》」：漢字の直前がかな（空白なし）だと、そのかなまでルビの対象に巻き込まれる。
// 既存ゲームは注意だけ、今回の変更・新規のページは失敗にする。
const RUBY_GLUED = /[ぁ-んァ-ヶー][一-龥々〆]+《/;
// lab-core の renderRubyText を使うページだけが対象（他方式のルビは対象外）
const rubyBad = pages.filter(p => { const t = fs.readFileSync(path.join(ROOT, p), 'utf8'); return t.includes('renderRubyText') && RUBY_GLUED.test(t); });
const rubyFix = '漢字の前に半角スペースを入れる（例「ポタの 旅《たび》」。ひらがなだけの語の直後にそのまま漢字を続けない）';
const rubyNow = rubyBad.filter(p => changed.has(p));
if (rubyNow.length) problems.push({ title: 'ルビ《》の直前がかなです（ルビの範囲がずれます）', fix: rubyFix, files: rubyNow });
const rubyOld = rubyBad.filter(p => !changed.has(p));
if (rubyOld.length) warns.push({ title: 'ルビ《》の直前がかなの箇所があります（既存ページ）', fix: rubyFix, files: rubyOld });
if (deep.length) problems.push({ title: 'ゲームHTMLがフォルダ1階層目にありません（../ がラボ一覧を指す前提）', fix: '1階層目へ移す', files: deep });
if (pages.length < 40) problems.push({ title: `ゲームページが少なすぎます（${pages.length}件）`, fix: '実行場所（リポジトリ直下）を確認', files: [] });

// 感想受付（一灯照隅）へ渡す game= は、日本語のゲーム名にする（受付の画面にそのまま表示される）。
// 公開中のHTML/JSとソースの両方を見る。変数で組み立てる値（encodeURIComponent(g.title) など）は対象外。
const JAPANESE = /[ぁ-んァ-ヶ一-龥々]/;
const GAME_PARAM = /ittoushouguu\.ryukyu-tane\.com[^"'`\s<>]*?[?&]game=([^"'`&#\s<>\\]*)(?:["'`]\s*\+\s*(?:encodeURIComponent\(\s*)?["'`]([^"'`]*)["'`])?/g;
const GAME_SET = /searchParams\.(?:set|append)\(\s*["'`]game["'`]\s*,\s*["'`]([^"'`]*)["'`]/g;
// ビルド後のJSは日本語が \uXXXX になることがあるので戻してから判定する
const decode = v => {
  const s = v.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  try { return decodeURIComponent(s.replace(/\+/g, ' ')); } catch { return s; }
};
const notJapanese = [];
const tracked = execSync('git ls-files -z', { encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0')
  .filter(f => /\.(html|js|mjs|jsx|ts|tsx|json)$/.test(f) && !/^(tools|qa)\//.test(f) && fs.existsSync(path.join(ROOT, f)));
for (const f of tracked) {
  const t = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/&amp;/g, '&');
  if (!t.includes('ittoushouguu')) continue;
  const values = [];
  for (const m of t.matchAll(GAME_PARAM)) {
    const v = m[1] || m[2];
    if (v !== undefined && !v.includes('${')) values.push(v);
  }
  for (const m of t.matchAll(GAME_SET)) values.push(m[1]);
  const bad = [...new Set(values.map(decode).filter(v => v && !JAPANESE.test(v)))];
  if (bad.length) notJapanese.push({ file: f, bad });
}
for (const { file, bad } of notJapanese) problems.push({ title: `感想の行き先の game= が日本語ではありません（${bad.join(', ')}）`, fix: "game= に日本語のゲーム名を入れる（例 encodeURIComponent('ゲーム名')）。ソースとビルド済みファイルの両方を直す", files: [file] });

console.log(`検査対象 ${pages.length} ページ` + (changed.size ? `（うち今回の変更 ${pages.filter(p => changed.has(p)).length}）` : ''));
for (const w of warns) console.log(`\n注意（失敗にはしません）${w.title}：\n` + w.files.map(f => `- ${f}`).join('\n') + `\n直し方: ${w.fix}`);
if (!problems.length) { console.log('OK: 静的構造に問題はありません'); process.exit(0); }
for (const p of problems) {
  console.log(`\n${p.title}：`);
  for (const f of p.files) { console.log(`- ${f}${changed.has(f) ? '  ← 今回の変更' : ''}`); console.log(`::error file=${f}::${p.title}`); }
  console.log(`直し方: ${p.fix}`);
}
process.exit(1);
