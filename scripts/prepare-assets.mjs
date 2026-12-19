/**
 * Asset preparation.
 *
 * Reads from references/ (never writes there) and writes optimised WebP copies
 * into public/. Run with `npm run assets`.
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
  },
  {
    from: path.join(refs, "project screenshots", "TIA.jpeg"),
    to: path.join(root, "public", "projects", "cmos-tia.webp"),
    width: 1600,
    quality: 80,
  },
  {
    from: path.join(refs, "project screenshots", "DRONE2.jpeg"),
    to: path.join(root, "public", "projects", "sky-sentinels.webp"),
    width: 1200,
    quality: 80,
  },
  {
    from: path.join(refs, "project screenshots", "TENG2.png"),
    to: path.join(root, "public", "projects", "teng.webp"),
    width: 1092,
    quality: 82,
  },
];

for (const job of jobs) {
  await mkdir(path.dirname(job.to), { recursive: true });
  await sharp(job.from)
    .resize({ width: job.width, withoutEnlargement: false, kernel: "lanczos3" })
    .webp({ quality: job.quality, effort: 5 })
    .toFile(job.to);

  const { size } = await stat(job.to);
  const name = path.relative(root, job.to);
  console.log(`${name.padEnd(38)} ${Math.round(size / 1024)} KB`);
}
