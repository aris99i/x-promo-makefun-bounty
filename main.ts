// Entry program for the make.fun bounty "post-x-promote-make-your-own-bounty-01".
// Written in this session, Node 22, standard library only.
//
// What the entry actually is: a single post on X that quotes make.fun's
// make-your-own-bounty announcement, carries a photo of its own, names
// make.fun (and @makefunai) and the entrant's play code in its text.
// The post itself is scored by the house from its replies, reposts and
// quotes — nothing this program writes is scored.
//
// All this program has to do is hand the post's address to the grader:
// it copies POST.json from the repository root into the output folder
// the grader reads (/output/POST.json in the container).
//
// Local run (from the repo root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// On success it prints nothing and out/POST.json holds the post address.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// In the grader's container these point at /bot and /output. Locally
// they can be overridden through the environment, as shown above.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  const source = join(BOT_DIR, 'POST.json');
  const target = join(OUTPUT_DIR, 'POST.json');
  copyFileSync(source, target);
  // Sanity check the copy before the grader reads it: it must be
  // valid JSON holding a single "url" string for the X post.
  const record = JSON.parse(readFileSync(target, 'utf8')) as unknown;
  if (
    typeof record !== 'object' ||
    record === null ||
    typeof (record as { url?: unknown }).url !== 'string'
  ) {
    throw new Error('POST.json has no "url" string for the X post');
  }
} catch (err) {
  console.error(
    `Could not copy POST.json out of ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}
