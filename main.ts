// GLASS HARBOR hand-in: stage the harbor sheet and its portraits, then
// seal them into the dossier the judges read. Nothing here touches the
// network or reaches outside the entry folder and the output folder.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// The entry root is wherever this file sits, so the hand-in works no
// matter which directory the grader launches it from.
const entryRoot = dirname(fileURLToPath(import.meta.url));

// Locally MAKEFUN_OUTPUT_DIR stands in for the grader's /output; a
// relative value is taken from the caller's working directory.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The two cargo holds that travel with the entry: the playable game and
// the screenshots whose first frame is the cover.
const cargo = ['game', 'screenshots'] as const;

mkdirSync(outputDir, { recursive: true });

for (const hold of cargo) {
  cpSync(join(entryRoot, hold), join(outputDir, hold), {
    recursive: true,
    dereference: false,
    errorOnExist: false,
    force: true,
  });
}

// Caps mirror this bounty's gate: 160 KiB of dossier text, at most four
// screenshots of 256 KiB each. The gate rebuilds the dossier from the
// copied folders and compares it byte for byte, so these must match.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
});

writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(
  `glass-harbor: staged game/ + screenshots/ and wrote dossier.json ` +
    `(${dossier.byteLength} bytes) to ${outputDir}`,
);
