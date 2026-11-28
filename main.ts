// DrukStats — entry harness for the make.fun national statistics site bounty.
//
// What this program does, in three steps:
//   1. Finds its output directory: $MAKEFUN_OUTPUT_DIR, or ./output.
//   2. Copies the static site (app/) and the screenshots (screenshots/)
//      into that directory, byte for byte, in a stable order.
//   3. Asks the kit's buildDossier helper to write /output/dossier.json
//      from what is actually in the output directory.
//
// It reads nothing from the network and uses only the Node standard
// library plus the vendored buildDossier helper from the kit.

import { cp, mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || './output';
// The grader runs `node /bot/main.ts` from a working directory that is NOT
// the repository, so the site must never be resolved from process.cwd():
// use the directory this file lives in, or $MAKEFUN_BOT_DIR when set.
const repoDir = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));

// Copy a directory tree into the output dir, entry names sorted so the
// result is the same on every run.
async function copyTree(name: string) {
  const src = join(repoDir, name);
  const dst = join(outDir, name);
  await mkdir(dst, { recursive: true });
  const names = (await readdir(src)).sort();
  for (const n of names) {
    await cp(join(src, n), join(dst, n), { recursive: true });
  }
}

async function main() {
  await mkdir(outDir, { recursive: true });
  await copyTree('app');
  await copyTree('screenshots');

  // buildDossier is synchronous and returns the dossier's bytes directly:
  // write them as-is. The scorer requires dossier.json to be byte for byte
  // what the vendored library writes, so it must NOT be re-serialised.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  await writeFile(join(outDir, 'dossier.json'), dossier);
  console.log('wrote', join(outDir, 'dossier.json'), dossier.length, 'bytes');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
