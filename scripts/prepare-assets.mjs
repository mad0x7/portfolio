/**
 * Asset preparation.
 *
 * Reads from references/ (never writes there) and writes optimised WebP copies
 * into public/. Run with `npm run assets`.
 *
 * Each used image gets its full-size file plus smaller width variants
 * (`<name>-<width>.webp`) for responsive `srcset` delivery. The full-size
 * file keeps the original width, quality and aspect ratio.
 *
 * Reference files stay unchanged. See decisions.md for the naming choices.
 */
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const refs = path.join(root, "references");

const jobs = [
  {
    from: path.join(refs, "banner", "TYPE2.png"),
    to: path.join(root, "public", "banner", "type2-dark.webp"),
    width: 2172,
    quality: 82,
    variants: [768, 1280, 1440, 1728],
  },
  {
    from: path.join(refs, "banner", "TYPE2_LIGHT.png"),
    to: path.join(root, "public", "banner", "type2-light.webp"),
    width: 2172,
    quality: 82,
  },
  {
    from: path.join(refs, "project screenshots", "PoQu-RISC-V.png"),
    to: path.join(root, "public", "projects", "poqu-riscv.webp"),
    width: 1600,
    quality: 80,
    variants: [480, 640, 800, 1200],
  },
  {
    from: path.join(refs, "project screenshots", "TIA.jpeg"),
    to: path.join(root, "public", "projects", "cmos-tia.webp"),
    width: 1600,
    quality: 80,
    variants: [480, 640, 800, 1200],
  },
  {
    from: path.join(refs, "project screenshots", "DRONE2.jpeg"),
    to: path.join(root, "public", "projects", "sky-sentinels.webp"),
    width: 1200,
    quality: 80,
    variants: [480, 640, 800],
  },
  {
    from: path.join(refs, "project screenshots", "TENG2.png"),
    to: path.join(root, "public", "projects", "teng.webp"),
    width: 1092,
    quality: 82,
    variants: [480, 640, 800],
  },
];

async function convert(job, to, width) {
  await mkdir(path.dirname(to), { recursive: true });
  await sharp(job.from)
    .resize({ width, withoutEnlargement: false, kernel: "lanczos3" })
    .webp({ quality: job.quality, effort: 5 })
    .toFile(to);

  const { size } = await stat(to);
  const name = path.relative(root, to);
  console.log(`${name.padEnd(44)} ${Math.round(size / 1024)} KB`);
}

for (const job of jobs) {
  await convert(job, job.to, job.width);

  for (const width of job.variants ?? []) {
    if (width >= job.width) continue;
    const parsed = path.parse(job.to);
    const variantTo = path.join(parsed.dir, `${parsed.name}-${width}${parsed.ext}`);
    await convert(job, variantTo, width);
  }
}
