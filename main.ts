// Boost entry for boost-x-daily-20261201-0600 (Node 22, standard library only).
// The program copies POSTS.json from the repository root to /output/POSTS.json
// and exits 0. That is all it has to do: the entry is the posts themselves,
// three quotes by @alldead0002 of make.fun's newest posts on X, each carrying
// make.fun and the play code makefun-reef-storm-mule in its own words.
// The house reads POSTS.json from the repository and the posts' reposts,
// quotes and likes from X; nothing this program writes is scored.
//
// Before copying, it checks POSTS.json is the list form the bounty asks for:
// {"posts": [...]} with 1 to 4 addresses of X posts, and refuses to write a
// bad file to /output.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POSTS_RE = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/;

function readPosts() {
  let data;
  try {
    data = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
  } catch (err) {
    throw new Error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.posts)) {
    throw new Error('POSTS.json must be the list form: {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
  }
  if (data.posts.length < 1 || data.posts.length > 4) {
    throw new Error(`POSTS.json must name 1 to 4 posts, got ${data.posts.length}`);
  }
  for (const url of data.posts) {
    if (typeof url !== 'string' || !POSTS_RE.test(url)) {
      throw new Error(`not an X post address: ${String(url)}`);
    }
  }
  return data;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  readPosts();
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error((err as Error).message);
  process.exit(1);
}
