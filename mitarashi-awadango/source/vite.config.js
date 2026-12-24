import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath } from 'node:url';

const three = fileURLToPath(new URL('./node_modules/three', import.meta.url));
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  // shared/characters は このフォルダの外にあるので、three の場所を教える
  resolve: { alias: [{ find: /^three$/, replacement: three + '/build/three.module.js' }] },
});
