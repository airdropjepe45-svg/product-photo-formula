// A two-swap studio product-photo prompt: the seller changes the product
// and its hero detail, while every photographic slot keeps a locked
// default. Written to /output/entry.txt, identical bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = [
  'FORMULA, swap first 2: "Studio e-commerce photo, one [PRODUCT: colour/material/finish], [HERO DETAIL] to camera, centred, uncropped, 80% of 1:1; [BACKGROUND=matte-white seamless sweep, grey if pale]; [ANGLE=eye-level 30° 3/4, overhead if flat]; [LENS=85mm f/8, deep focus]; [LIGHTING=5500K softbox 45° left, fill right 2:1, rim behind, soft shadow; glass/metal: black cards]; [STYLE=photoreal catalogue, true colour/texture]. No people/props/copies/added text/glare/warping."',
  'EXAMPLE: "Brushed-steel wristwatch, navy dial to camera, centred, uncropped, 80% of 1:1; matte-white sweep; eye-level 30° 3/4; 85mm f/8; 5500K softbox 45° left, fill right 2:1, rim behind, black cards, soft shadow; photoreal catalogue, true navy/steel. No people/props/copies/added text/glare/warping."',
].join("\n");

// Keep the gate limits explicit: a later wording tweak should fail here,
// in testing, rather than silently producing an invalid entry.
if (formula.length > 780 || formula.split(/\s+/).length >= 120) {
  throw new Error("formula exceeds the 780-character / 120-word gate");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, formula, "utf8");
