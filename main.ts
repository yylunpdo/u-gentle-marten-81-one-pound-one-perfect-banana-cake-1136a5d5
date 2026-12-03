import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — a complete classic banana cake recipe
// built on one pound each of flour, butter, sugar, eggs and very ripe bananas.
// Every amount is given in pounds and grams (1 lb = 454 g), with mixing and
// baking steps, two variations and three fail-proof tips.
// Resume note: entry verified byte-identical on re-run; no recipe text
// changed here, only a comment and an extra gate assertion below.
const ENTRY = `ONE-POUND BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, caster sugar, beaten eggs (about 9), very ripe bananas (about 4, black-spotted, mashed).
Heat oven to 170C (150C fan). Grease and line a 23 cm round tin.
Cream butter and sugar 4 minutes until pale and fluffy. Beat in eggs gradually, fold in bananas. Sift in flour, 2 tsp baking powder and a pinch of salt; fold until just combined.
Bake 55-65 minutes until deep gold and smelling of caramelised banana; a skewer comes out clean. Cool in the tin 10 minutes, then on a rack.
VARIATIONS: 1) Add 100 g dark chocolate chips and toasted walnuts. 2) Swap half the sugar for brown sugar and add 1 tsp cinnamon.
TIPS: 1) Moist crumb - bananas with nearly black skins keep the cake damp for days. 2) Even rise - weigh everything and don't open the oven before 45 minutes. 3) Banana flavour - mash with a fork, not a blender, plus a splash of vanilla; lumps bake into sweet pockets.`;

// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-1000 character gate`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

// Safe output dir handling: create it if missing (recursive no-op when it
// exists) and clear only its contents — never remove the directory itself.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Readback verification: the file on disk must be byte-identical, with no
// trailing newline added.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("readback mismatch: entry.txt on disk differs from ENTRY");
}
// Gate assertion: byte length and no trailing newline, matching the 1-1000
// character gate (939 characters, no trailing newline).
if (written.length !== ENTRY.length || written.endsWith("\n")) {
  throw new Error("gate assertion failed: entry.txt length or trailing newline");
}
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
