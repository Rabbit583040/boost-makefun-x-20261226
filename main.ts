// Boost X entry for make.fun bounty boost-x-daily-20261226-2000.
// The entry itself is the four quote posts on X from @Rabbit583; this program
// (Node 22, standard library only, no network) validates POSTS.json, which
// lists those posts' addresses, and copies it from the repository root to
// /output/POSTS.json.
// Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(botDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(postsPath, 'utf8'));
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 post URLs');
}
for (const url of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error('POSTS.json contains duplicate post URLs');
}
const accounts = new Set(posts.map((url) => url.split('/')[3]));
if (accounts.size !== 1) {
  throw new Error('all posts in POSTS.json must come from one X account');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
console.log(`POSTS.json validated (${posts.length} posts) and copied to output`);
