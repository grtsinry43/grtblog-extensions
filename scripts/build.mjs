#!/usr/bin/env node
// Builds every package listed in grtblog-extensions.json into a self-contained
// ESM `dist/entry.js` + `dist/style.css`, then writes `manifest.lock.json`.
//
//   node scripts/build.mjs                 # build all
//   node scripts/build.mjs video chart     # build selected packages
//   node scripts/build.mjs --watch         # rebuild on change
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'vite';
import { grtblogExtensionPlugin } from '@grtblog/extension-sdk/vite';

const repoRoot = resolve(import.meta.dirname, '..');
const repo = JSON.parse(readFileSync(resolve(repoRoot, 'grtblog-extensions.json'), 'utf8'));

const args = process.argv.slice(2);
const watch = args.includes('--watch');
const only = new Set(args.filter((a) => !a.startsWith('--')));

const targets = repo.extensions.filter((ext) => only.size === 0 || only.has(ext.name));
if (targets.length === 0) {
  console.error(`No matching packages: ${[...only].join(', ')}`);
  process.exit(1);
}

for (const ext of targets) {
  const root = resolve(repoRoot, ext.path);
  const started = Date.now();
  await build({
    root,
    configFile: false,
    publicDir: false,
    logLevel: 'warn',
    build: {
      lib: {
        entry: resolve(root, 'src/entry.ts'),
        formats: ['es'],
        fileName: () => 'entry.js',
        cssFileName: 'style',
      },
      outDir: 'dist',
      emptyOutDir: true,
      target: 'es2020',
      minify: true,
      sourcemap: false,
      assetsInlineLimit: 16 * 1024,
      ...(watch ? { watch: {} } : {}),
    },
    plugins: [grtblogExtensionPlugin()],
  });
  console.log(`✓ ${repo.namespace}/${ext.name}  ${Date.now() - started}ms`);
}
