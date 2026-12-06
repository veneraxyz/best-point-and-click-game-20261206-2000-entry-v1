// main.ts — hands "Mara and the Clockwork Owl" in to make.fun.
//
// The game is plain static files under game/ (game/index.html plus its ES
// modules, no library, no network request). This program copies game/ and
// screenshots/ from beside this file into /output and writes
// /output/dossier.json with the kit's vendored buildDossier library, so the
// judge reads the same summary the gate checks.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. Run it twice: both runs must write the
// same bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, as the kit's gate.json states them: the dossier text
// is capped at 160 KiB; at most 4 screenshots of 256 KiB each; game/ holds at
// most 993 files and directories and 48 MiB in all, with no path over 1,000
// bytes; index.html is at most 1 MiB. An entry over a cap is refused here,
// before it is ever handed in.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn() {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
  }
  try {
    writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      console.error(
        `main.ts: caps are ${DOSSIER_MAX_IMAGES} screenshots of at most ${DOSSIER_MAX_BYTES} bytes, ` +
          `index.html at most ${INDEX_HTML_MAX_BYTES} bytes, a game path at most ${GAME_PATH_MAX_BYTES} bytes.`,
      );
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  console.log(`main.ts: wrote ${outDir}/dossier.json`);
}

handIn();
