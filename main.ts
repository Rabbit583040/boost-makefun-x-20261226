// Entry program for the Boost X daily bounty round opening 2026-12-26.
// The real entry is four public quote posts; this script checks the
// POSTS.json manifest and stages it into the output folder for grading.
// It uses only the Node standard library and never touches the network.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const manifestPath = join(sourceDir, 'POSTS.json');

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const urls = manifest.posts;

if (!Array.isArray(urls) || urls.length === 0 || urls.length > 4) {
  throw new Error('expected between one and four post urls');
}

const handles = new Set();
for (const url of urls) {
  const match = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/.exec(url);
  if (!match) throw new Error('bad post url: ' + url);
  handles.add(match[1].toLowerCase());
}

if (handles.size !== 1) throw new Error('posts span multiple accounts');
if (new Set(urls).size !== urls.length) throw new Error('duplicate urls');

mkdirSync(targetDir, { recursive: true });
copyFileSync(manifestPath, join(targetDir, 'POSTS.json'));
const handle = [...handles][0];
console.log('validated ' + urls.length + ' posts by @' + handle + ', manifest staged');
