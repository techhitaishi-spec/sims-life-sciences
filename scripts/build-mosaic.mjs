// Cuts 100 small squares from the camera originals and packs them into one picture for the photo DNA.
// Usage: npm run mosaic -- /path/to/originals   (originals are never modified)
// scripts/mosaic.json lists [file, left, top, size] as parts of the photo's width (top: of its height).
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) { console.error("Usage: npm run mosaic -- /path/to/originals"); process.exit(1); }
const root = path.resolve(import.meta.dirname, "..");
const list = JSON.parse(await readFile(path.join(import.meta.dirname, "mosaic.json"), "utf8"));
const SIDE = 10, BIG = 176, SMALL = 104, tiles = [];
const queue = list.map((item, i) => [item, i]);
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let next = queue.shift(); next; next = queue.shift()) {
    const [[file, x, y, size], i] = next;
    const { data, info } = await sharp(path.join(source, file)).rotate().raw().toBuffer({ resolveWithObject: true });
    const width = Math.min(Math.round(size * info.width), info.width, info.height);
    const left = Math.min(Math.round(x * info.width), info.width - width), top = Math.min(Math.round(y * info.height), info.height - width);
    const input = await sharp(data, { raw: info }).extract({ left, top, width, height: width }).resize(BIG, BIG).png().toBuffer();
    tiles.push({ input, left: (i % SIDE) * BIG, top: Math.floor(i / SIDE) * BIG });
  }
}));
const sheet = await sharp({ create: { width: SIDE * BIG, height: SIDE * BIG, channels: 3, background: "#dbe5d1" } }).composite(tiles).png().toBuffer();
await mkdir(path.join(root, "public/mosaic"), { recursive: true });
await sharp(sheet).webp({ quality: 74 }).toFile(path.join(root, "public/mosaic/photos-176.webp"));
await sharp(sheet).resize(SIDE * SMALL).webp({ quality: 74 }).toFile(path.join(root, "public/mosaic/photos-104.webp"));
console.log(`${tiles.length} squares packed`);
