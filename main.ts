// The World in One Picture — Sunday 29 November 2026.
// The entry is a hand-built newspaper front page (front-page.html, rendered
// to entry.png at exactly 1024x1024). This program's whole job is to place
// that image where the grader expects it: <output dir>/entry.png.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader hands us a fresh output directory, but create it if missing
// so a bare local run works too.
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
