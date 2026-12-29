// Granite & Glow — Aurora Curling: hand-in program (Node 22, standard
// library only). The playable game is the static page in
// game/index.html: a complete top-down curling match against an AI
// skip — 4 ends, 4 stones each, mouse aim with a predicted curling
// trajectory, hold-to-charge power with a draw-weight marker, A/D
// curl direction, sweeping that straightens and extends the stone
// (with a visible brush trail), elastic stone collisions, hog-line
// and back-line rules, hammer rotation, real curling scoring, and
// synthesized WebAudio sound. All art is canvas-drawn, no network.
//
// This program copies game/ and screenshots/ beside it into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR outside it) and
// writes dossier.json there with the vendored make.fun library:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly before copying if the bundle beside this file is incomplete.
const required = [
  "game/index.html",
  "screenshots/shot1.jpg",
  "screenshots/shot2.jpg",
  "screenshots/shot3.jpg",
  "screenshots/shot4.jpg",
  "README.md",
  "LICENSE",
];
let complete = true;
for (const f of required) {
  const p = join(here, f);
  const good = existsSync(p) && statSync(p).size > 0;
  console.log(`${good ? "OK " : "MISS"} ${f}`);
  if (!good) complete = false;
}
if (!complete) process.exit(1);

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("Granite & Glow: game/, screenshots/ and dossier.json written to " + out);
