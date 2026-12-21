import { readFile, writeFile, copyFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(process.argv[2] ?? resolve(root, "../bod"));
const tokens = await readFile(resolve(source, "packages/core-web/src/ui/styles/tokens.css"), "utf8");
await writeFile(resolve(root, "src/styles/vendor/bod-tokens.css"), tokens.replace(/@theme\s*\{/, ":root {"));
await copyFile(
  resolve(source, "packages/core-web/src/ui/styles/buttons.css"),
  resolve(root, "src/styles/vendor/bod-buttons.css"),
);
for (const [from, to] of [
  ["packages/core-web/src/ui/actions/button-interactions.ts", "src/lib/vendor/button-interactions.ts"],
  ["apps/web/public/brand/logo-black.svg", "public/brand/logo-black.svg"],
  ["apps/web/public/brand/logo-white.svg", "public/brand/logo-white.svg"],
  ["apps/web/public/brand/favicon.svg", "public/brand/favicon.svg"],
  ["apps/web/public/brand/favicon.png", "public/brand/favicon.png"],
  ["apps/web/public/brand/apple-touch-icon.png", "public/brand/apple-touch-icon.png"],
  ["apps/web/public/favicon.ico", "public/favicon.ico"],
  ["apps/web/public/fonts/plus-jakarta-sans.ttf", "src/assets/plus-jakarta-sans.ttf"],
  ["apps/web/public/fonts/OFL.txt", "public/licenses/OFL.txt"],
  ["LICENSE", "public/licenses/bod.txt"],
]) {
  await mkdir(dirname(resolve(root, to)), { recursive: true });
  await copyFile(resolve(source, from), resolve(root, to));
}

const svg = await readFile(resolve(source, "apps/web/public/brand/logo-black.svg"), "utf8");
await writeFile(resolve(root, "src/assets/brand-mark.json"), JSON.stringify({ svg }) + "\n");
