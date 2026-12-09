// Converts the original Yogagarhi assets into small WebP files for /public/img
// and writes src/lib/images.json (width/height/srcset data for <Img>).
// Usage: node scripts/optimize-images.mjs <folder-with-originals>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the original images.");
const out = path.resolve("public/img");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// name -> widths to generate (capped at the original width)
const plan = {
  "hero-yoga-bali": [640, 1024],
  "water-temple": [640, 1280],
  "gallery-1": [480, 854],
  "yoga-lifestyle": [480, 800],
  "living-philosophy": [480, 683],
  "course-100hr-new": [480, 800],
  "course-200hr-new": [480, 800],
  "course-300hr-v2": [480, 854],
  "ready-to-begin-bg": [768, 1600],
  "yoga-river": [640, 1280],
  "pre-yttc-online": [480, 682],
  "small-group-work": [480, 768],
  "yoga-alliance-graduates": [640, 1280],
  "himalayan-lineage": [480, 1024],
  "group-class": [480, 854],
  "warrior-sequence": [480, 854],
  "yoga-sequences": [480, 560],
  "post-support-3": [480, 1024],
  "post-support-4": [480, 768],
  "founder-image": [480, 864],
  "chanda-ji-hd": [480, 960],
  "rahul-ji-hd": [480, 640],
  "rohit-ji-hd": [480, 960],
  "abhishek-ji-hd": [480, 908],
  "ankit-ji-hd": [480, 960],
  "balinese-massage": [480, 800],
  "workshop-sound-healing-update": [480, 1024],
  "ayurvedic-meals": [480, 800],
  "sattvic-breakfast-new": [480, 1024],
  "pool-villa": [480, 1024],
  "ceremony": [480, 960],
  "meditation-practice": [480, 800],
  "gallery-3-new": [480, 960],
  "gallery-4-new": [480, 819],
  "gallery-5-latest": [480, 683],
  "gallery-6-new": [480, 1024],
  "gallery-7": [480, 854],
  "gallery-8": [480, 1200],
  "activity-waterfall-new": [480, 768],
  "balinese-dance-new": [480, 1024],
  "rice-field-trek": [500],
  "community-beach": [720],
  "post-support-1": [480, 1024],
  "webinar-background": [768, 1600],
};

const manifest = {};
let total = 0;
for (const [name, widths] of Object.entries(plan)) {
  const file = fs.readdirSync(src).find((f) => f.startsWith(name + "."));
  if (!file) { console.warn("missing", name); continue; }
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();
  const ws = [...new Set(widths.map((w) => Math.min(w, meta.width)))];
  const variants = [];
  for (const w of ws) {
    const dest = path.join(out, `${name}-${w}.webp`);
    await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72, effort: 6 }).toFile(dest);
    total += fs.statSync(dest).size;
    variants.push(w);
  }
  manifest[name] = { w: meta.width, h: meta.height, v: variants };
}

// Logo spiral (transparent) and the Yoga Alliance mark
for (const [name, file, w] of [["logo-spiral", "logo-hd.png", 192], ["yoga-alliance", "yoga-alliance-official.png", 330]]) {
  const input = path.join(src, file);
  const meta = await sharp(input).metadata();
  const dest = path.join(out, `${name}-${w}.webp`);
  // the Yoga Alliance PNG has stray marks in its corners: keep only the mark itself
  let img = sharp(input);
  if (name === "yoga-alliance") {
    // the PNG has two stray dots in its left corners: paint them out with the white background
    const white = (width, height) => ({ create: { width, height, channels: 4, background: "#fefefe" } });
    img = sharp(await img.composite([
      { input: white(64, 44), left: 0, top: 0 },
      { input: white(64, 40), left: 0, top: meta.height - 40 },
    ]).png().toBuffer());
  }
  await img.resize({ width: w }).webp({ quality: 85, alphaQuality: 90 }).toFile(dest);
  total += fs.statSync(dest).size;
  manifest[name] = { w: meta.width, h: meta.height, v: [w] };
}
// Varkala panel: the beach band of beach-yoga, below the Balinese temple and volcano
{
  const input = path.join(src, "beach-yoga.jpg");
  const meta = await sharp(input).metadata();
  const top = Math.round(meta.height * 0.43);
  const crop = sharp(input).extract({ left: 0, top, width: meta.width, height: meta.height - top });
  const v = [];
  for (const w of [640, 1024]) {
    const dest = path.join(out, `varkala-beach-${w}.webp`);
    await crop.clone().resize({ width: w }).webp({ quality: 72, effort: 6 }).toFile(dest);
    total += fs.statSync(dest).size;
    v.push(w);
  }
  manifest["varkala-beach"] = { w: meta.width, h: meta.height - top, v };
}

// favicon / app icon from the spiral
await sharp(path.join(src, "logo-hd.png")).resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("src/app/icon.png");

fs.writeFileSync("src/lib/images.json", JSON.stringify(manifest));
console.log(`${Object.keys(manifest).length} images, ${(total / 1024 / 1024).toFixed(2)} MB written to public/img`);
