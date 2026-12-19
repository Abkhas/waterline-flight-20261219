// WATERLINE — the water-bomber dossier hand-in.
//
// This entrypoint is the last scoop before the drop: it carries the playable
// game/ tree and the root screenshots/ folder into the output directory and
// seals them into dossier.json for the judge. The root screenshots are the
// judge sheet — the cover and proof frames the verdict is read from — so
// they travel beside the game exactly as they sit beside this file, never
// from a nested copy that could drift stale.
//
// Run with Node 22 (native TypeScript, ESM):  node main.ts
// Output lands in $MAKEFUN_OUTPUT_DIR, defaulting to /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// Everything this hand-in ships lives beside this file at the repo root.
const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The bounty's gate caps, stated plainly so a refusal names the exact limit
// the load exceeded: dossier text, the judge-sheet screenshots, and the
// size of the game tree itself.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  mkdirSync(out, { recursive: true });

  // Scoop up the cargo: the game tree and, when present, the root
  // screenshots that form the judge sheet. Remember what actually boarded
  // so the success line can report it — a silent missing screenshots/
  // folder would otherwise only surface as a thin judge sheet.
  const copied: string[] = [];
  for (const name of ['game', 'screenshots'] as const) {
    const source = join(here, name);
    if (existsSync(source)) {
      cpSync(source, join(out, name), { recursive: true });
      copied.push(name);
    }
  }

  // Seal the load: buildDossier reads the copied tree back from the output
  // directory, so what is judged is byte-for-byte what was handed in.
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, buildDossier(out, caps));

  console.log(
    `WATERLINE dossier written: ${dossierPath} (copied: ${copied.join(', ') || 'nothing'})`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    // A refused load is a verdict, not a crash: say why, fail the run,
    // and let the caller fix the cargo instead of reading a stack trace.
    console.error(`WATERLINE dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
