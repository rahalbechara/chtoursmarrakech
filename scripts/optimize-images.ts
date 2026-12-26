import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

/**
 * One-time migration helper: converts downloaded legacy photos into descriptive,
 * kebab-case, size-capped WebP files for Next.js <Image />.
 *
 * Usage: npm run images:optimize -- <directory-with-downloaded-originals>
 * The directory must contain one original file per entry in
 * src/content/image-sources.json (named after its `filename` with the original extension).
 */
const [, , sourceDir] = process.argv;
if (!sourceDir) {
  console.error("Usage: npm run images:optimize -- <sourceDir>");
  process.exit(1);
}

const root = process.cwd();
const sources = JSON.parse(
  fs.readFileSync(path.join(root, "src/content/image-sources.json"), "utf8"),
) as Array<{ src: string; filename: string }>;
const outDir = path.join(root, "public/images");
fs.mkdirSync(outDir, { recursive: true });

async function main() {
  let converted = 0;
  let missing = 0;
  let bytesBefore = 0;
  let bytesAfter = 0;

  for (const item of sources) {
    const base = item.filename.replace(/\.webp$/, "");
    const found = fs.readdirSync(sourceDir).find((f) => path.parse(f).name === base);
    if (!found) {
      console.warn("Missing source for", item.filename);
      missing++;
      continue;
    }
    const input = path.join(sourceDir, found);
    const output = path.join(outDir, item.filename);
    bytesBefore += fs.statSync(input).size;
    const isLogo = base.toLowerCase() === "logo";
    await sharp(input)
      .rotate()
      .resize({ width: isLogo ? 320 : 1600, withoutEnlargement: true })
      .webp({ quality: isLogo ? 90 : 80, effort: 5 })
      .toFile(output);
    bytesAfter += fs.statSync(output).size;
    converted++;
  }

  console.log({
    converted,
    missing,
    totalSources: sources.length,
    bytesBefore,
    bytesAfter,
    savedPercent: Math.round((1 - bytesAfter / bytesBefore) * 100),
  });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
