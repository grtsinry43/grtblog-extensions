#!/usr/bin/env node
// Validates grtblog-extensions.json and every package (manifest, lockfile, and
// actual dist/ SHA-256 hashes) using @grtblog/extension-sdk.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { validateExtensionPackage } from '@grtblog/extension-sdk';

const repoRoot = resolve(import.meta.dirname, '..');
const repoManifest = JSON.parse(readFileSync(resolve(repoRoot, 'grtblog-extensions.json'), 'utf8'));

function collectActualFiles(pkgDir) {
  const distDir = resolve(pkgDir, 'dist');
  const out = {};
  if (!existsSync(distDir)) return out;
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        const rel = relative(pkgDir, full).split('\\').join('/');
        const buf = readFileSync(full);
        out[rel] = {
          sha256: createHash('sha256').update(buf).digest('hex'),
          size: statSync(full).size,
        };
      }
    }
  };
  walk(distDir);
  return out;
}

let failed = 0;
for (const entry of repoManifest.extensions) {
  const pkgDir = resolve(repoRoot, entry.path);
  const manifest = JSON.parse(readFileSync(resolve(pkgDir, 'extension.json'), 'utf8'));
  const lockfile = JSON.parse(readFileSync(resolve(pkgDir, 'manifest.lock.json'), 'utf8'));
  const actualFiles = collectActualFiles(pkgDir);

  const res = validateExtensionPackage({
    repoManifest,
    extensionName: entry.name,
    extensionManifest: manifest,
    lockfile,
    actualFiles,
  });

  if (!res.ok) {
    failed++;
    console.error(`✗ ${repoManifest.namespace}/${entry.name}`);
    for (const err of res.errors) {
      console.error(`  - [${err.code}] ${err.path}: ${err.message}`);
    }
  } else {
    const totalBytes = Object.values(actualFiles).reduce((sum, f) => sum + f.size, 0);
    console.log(`✓ ${repoManifest.namespace}/${entry.name} (${manifest.kind}, ${(totalBytes / 1024).toFixed(1)} kB)`);
  }
}

if (failed > 0) {
  console.error(`\n${failed} package(s) failed validation.`);
  process.exit(1);
}
console.log(`\nAll ${repoManifest.extensions.length} official extensions passed validation.`);
