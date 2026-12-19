/**
 * Convert the working TTF copies in public/fonts to WOFF2.
 * Source files in references/ are never touched.
 * Run with: npm run fonts
 */
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { compress } from "wawoff2";

const DIR = "public/fonts";

const entries = await readdir(DIR);

for (const name of entries) {
  if (!name.toLowerCase().endsWith(".ttf")) continue;

  const source = join(DIR, name);
  const target = source.replace(/\.ttf$/i, ".woff2");
  const input = await readFile(source);
  const output = await compress(input);
  await writeFile(target, output);

  const [before, after] = await Promise.all([stat(source), stat(target)]);
  const saved = Math.round((1 - after.size / before.size) * 100);
  console.log(`${name}: ${Math.round(before.size / 1024)} KB -> ${Math.round(after.size / 1024)} KB (-${saved}%)`);
}
