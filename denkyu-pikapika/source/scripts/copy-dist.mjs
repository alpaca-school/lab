// ビルド結果(dist/index.html, 1ファイル)を、ゲームフォルダ直下の index.html にコピーする
import { copyFileSync } from 'node:fs';
copyFileSync(new URL('../dist/index.html', import.meta.url), new URL('../../index.html', import.meta.url));
console.log('copied dist/index.html -> ../index.html');
