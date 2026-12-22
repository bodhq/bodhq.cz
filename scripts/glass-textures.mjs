import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import sharp from "sharp";

const source = resolve(import.meta.dirname, "../public/brand/glass");
const output = join(source, "mobile");
await mkdir(output, { recursive: true });

// predni hrana zustava ostrejsi, vnitrni plochy sdileji mensi textury
for (const theme of ["light", "dark"]) {
  for (const [index, width] of [960, 864, 864, 864, 1152, 720].entries()) {
    const file = theme + index + ".webp";
    await sharp(join(source, file))
      .resize({ width })
      .webp({ quality: 90 })
      .toFile(join(output, file));
  }
}
