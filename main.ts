import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Template: "[PRODUCT] on [SURFACE], [BACKGROUND], soft window light from left, gentle shadows, 45-degree three-quarter angle, 85mm lens at f/4, shallow depth of field, clean e-commerce style, true colors, sharp label, centered composition, no props, no hands, no text overlay."
Example: "hand-poured amber soy candle in a clear glass jar on a pale oak table, warm cream background, soft window light from left, gentle shadows, 45-degree three-quarter angle, 85mm lens at f/4, shallow depth of field, clean e-commerce style, true colors, sharp label, centered composition, no props, no hands, no text overlay."
Swap only the bracketed slots; keep every locked setting unchanged for a consistent catalog.`;

const MAX_CHARACTERS = 780;
const MAX_WORDS_EXCLUSIVE = 120;

const characters = [...text].length;
const words = text.trim().split(/\s+/).length;

if (!text.trim()) throw new Error("Entry must not be empty");
if (text !== text.trim()) throw new Error("Entry must not have leading or trailing whitespace");
if (characters > MAX_CHARACTERS) {
  throw new Error(`Entry is ${characters} characters; maximum is ${MAX_CHARACTERS}`);
}
if (words >= MAX_WORDS_EXCLUSIVE) {
  throw new Error(`Entry is ${words} words; must be under ${MAX_WORDS_EXCLUSIVE}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, text);
console.log(
  `Wrote ${outputPath}: ${characters}/${MAX_CHARACTERS} characters, ${words} words (limit <${MAX_WORDS_EXCLUSIVE})`,
);
