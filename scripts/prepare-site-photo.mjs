/** Usage: node scripts/prepare-site-photo.mjs <name> <generated-source.png> */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";
const [name, source] = process.argv.slice(2);
if (!/^[a-z-]+$/.test(name ?? "") || !source) throw new Error("Provide an asset name and source path");
await mkdir("public/photos", { recursive: true });
const output = `public/photos/${name}.webp`;
await sharp(source).rotate().resize({ width: 1536, withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
console.log(output);
