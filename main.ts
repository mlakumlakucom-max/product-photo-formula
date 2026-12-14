import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Template: "[PRODUCT] on [SURFACE], [BACKGROUND], soft window light from left, gentle shadows, 45-degree three-quarter angle, 85mm lens at f/4, shallow depth of field, clean e-commerce style, true colors, sharp label, centered composition, no props, no hands, no text overlay."
Example: "hand-poured amber soy candle in a clear glass jar on a pale oak table, warm cream background, soft window light from left, gentle shadows, 45-degree three-quarter angle, 85mm lens at f/4, shallow depth of field, clean e-commerce style, true colors, sharp label, centered composition, no props, no hands, no text overlay."
Swap only the bracketed slots; keep every locked setting unchanged for a consistent catalog.`;

const characters = [...text].length;
const words = text.trim().split(/\s+/).length;

if (!text.trim()) throw new Error("Entry must not be empty");
if (text !== text.trim()) throw new Error("Entry must not have leading or trailing whitespace");
if (characters > 780) throw new Error(`Entry is ${characters} characters; maximum is 780`);
if (words >= 120) throw new Error(`Entry is ${words} words; must be under 120`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text);
console.log(`Wrote entry.txt: ${characters} characters, ${words} words`);
