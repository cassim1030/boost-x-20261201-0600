// Boost entry for boost-x-daily-20261201-0600 (Node 22, standard library only).
// The program copies POSTS.json from the repository root to /output/POSTS.json
// and exits 0. That is all it has to do: the entry is the posts themselves,
// three quotes by @alldead0002 of make.fun's newest posts on X, each carrying
// make.fun and the play code makefun-reef-storm-mule in its own words.
// The house reads POSTS.json from the repository and the posts' reposts,
// quotes and likes from X; nothing this program writes is scored.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
