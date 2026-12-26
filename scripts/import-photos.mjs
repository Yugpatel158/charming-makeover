/**
 * Import photos (e.g. saved from Instagram) into the website.
 *
 *   npm run photos                 # reads ./instagram-photos
 *   npm run photos -- <folder>     # reads another folder
 *
 * Photos fill the site's image slots in this order:
 *   1. hero (home page)  2. about  3. one per service
 *   4. gallery slots (only after everything else is filled)
 * To put a specific photo in a specific place, name the file:
 *   gallery-1.jpg · hero.jpg · about.jpg · service-bridal.jpg  (any image extension)
 *
 * Each photo is rotated upright, smart-cropped (keeps faces in frame), resized
 * for its slot and saved as a compressed JPG in client/public/images/.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { services, gallery } from "../server/src/data/content.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const outArg = args.find((a) => a.startsWith("--out="));
const srcDir = path.resolve(root, args.find((a) => !a.startsWith("--")) || "instagram-photos");
const outDir = outArg ? path.resolve(outArg.slice(6)) : path.join(root, "client/public/images");

const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff", ".gif"]);
const SIZE = {
  gallery: [900, 1125],
  hero: [800, 1000],
  about: [900, 1125],
  service: [900, 990],
  normal: [900, 820],
  tall: [700, 1320],
  wide: [1400, 620],
};

// Slots in priority order
const slots = [
  { key: "hero", file: "hero-spotlight.jpg", size: SIZE.hero, label: "Home hero" },
  { key: "about", file: "about.jpg", size: SIZE.about, label: "About photo" },
  ...services.map((s) => ({
    key: `service-${s.id}`,
    file: `services/${s.id}.jpg`,
    size: SIZE.service,
    label: `Service: ${s.title}`,
  })),
  ...gallery.map((g) => ({
    key: `gallery-${g.id}`,
    file: `gallery/${g.id}.jpg`,
    size: SIZE.gallery,
    label: `Gallery ${g.id}`,
  })),
];

function slotKeyFromName(name) {
  const base = path.parse(name).name.toLowerCase().trim();
  if (base === "hero" || base === "about") return base;
  let m = base.match(/^gallery[-_ ]?(\d+)$/);
  if (m) return `gallery-${Number(m[1])}`;
  m = base.match(/^services?[-_ ](.+)$/);
  if (m) return `service-${m[1]}`;
  return null;
}

async function main() {
  let entries;
  try {
    entries = await fs.readdir(srcDir, { withFileTypes: true });
  } catch {
    console.error(`\n✗ Folder not found: ${srcDir}\n  Create it and put your photos inside.\n`);
    process.exit(1);
  }

  const files = entries
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const images = files.filter((f) => EXT.has(path.extname(f).toLowerCase()));
  const skipped = files.filter((f) => !EXT.has(path.extname(f).toLowerCase()) && !f.startsWith("."));
  if (!images.length) {
    console.error(`\n✗ No images found in ${srcDir}\n  Supported: ${[...EXT].join(" ")}\n`);
    process.exit(1);
  }

  // 1) explicitly named files
  const assignment = new Map();
  const free = [];
  for (const f of images) {
    const key = slotKeyFromName(f);
    if (key && slots.some((s) => s.key === key) && !assignment.has(key)) assignment.set(key, f);
    else free.push(f);
  }
  // 2) fill the remaining slots in order
  for (const slot of slots) {
    if (!assignment.has(slot.key) && free.length) assignment.set(slot.key, free.shift());
  }

  await fs.mkdir(path.join(outDir, "gallery"), { recursive: true });
  await fs.mkdir(path.join(outDir, "services"), { recursive: true });

  console.log(`\nImporting from ${path.relative(root, srcDir) || srcDir}\n`);
  let ok = 0;
  for (const slot of slots) {
    const src = assignment.get(slot.key);
    if (!src) continue;
    const [w, h] = slot.size;
    const dest = path.join(outDir, slot.file);
    try {
      await sharp(path.join(srcDir, src))
        .rotate()
        .resize(w, h, { fit: "cover", position: sharp.strategy.attention })
        .jpeg({ quality: 82, mozjpeg: true, progressive: true })
        .toFile(dest);
      const kb = Math.round((await fs.stat(dest)).size / 1024);
      console.log(`  ✓ ${slot.label.padEnd(38)} ← ${src}  (${w}×${h}, ${kb} KB)`);
      ok++;
    } catch (err) {
      console.log(`  ✗ ${slot.label.padEnd(38)} ← ${src}  (${err.message})`);
    }
  }

  const empty = slots.filter((s) => !assignment.has(s.key));
  console.log(`\n${ok} photo(s) placed.`);
  if (empty.length) console.log(`${empty.length} slot(s) still show the logo tile: ${empty.map((s) => s.key).join(", ")}`);
  if (free.length) console.log(`Not used (all slots full): ${free.join(", ")}`);
  if (skipped.length) console.log(`Skipped (not a supported image, e.g. HEIC or video): ${skipped.join(", ")}`);
  console.log("");
}

main();
