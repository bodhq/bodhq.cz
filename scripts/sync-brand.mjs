import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const source = resolve(args.find((arg) => arg !== "--check") ?? resolve(root, "../bod"));
const check = args.includes("--check");
const files = new Map();

for (const [from, to] of [
  ["apps/docs/scripts/seo.py", "scripts/seo.py"],
  ["packages/core-web/src/ui/styles/buttons.css", "src/styles/vendor/bod-buttons.css"],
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
  files.set(to, await readFile(resolve(source, from)));
}

const tokens = await readFile(resolve(source, "packages/core-web/src/ui/styles/tokens.css"), "utf8");
if (!/@theme\s*\{/.test(tokens)) throw new Error("Chybí blok @theme.");
files.set("src/styles/vendor/bod-tokens.css", Buffer.from(tokens.replace(/@theme\s*\{/, ":root {")));
const svg = files.get("public/brand/logo-black.svg").toString("utf8");
files.set("src/assets/brand-mark.json", Buffer.from(JSON.stringify({ svg }) + "\n"));

for (const [path, content] of files) {
  const target = resolve(root, path);
  if (check) {
    const current = await readFile(target).catch((error) => {
      if (error.code !== "ENOENT") throw error;
      return null;
    });
    if (!current?.equals(content)) {
      console.error(`Soubor neodpovídá zdroji: ${path}`);
      process.exitCode = 1;
    }
  } else {
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content);
  }
}
