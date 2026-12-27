import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const packages = join(root, "node_modules");
const next = join(packages, "next");
const compiled = join(next, "dist/compiled");
const notices = new Map();

// stejne zneni pro vice knihoven uvedeme jednou se vsemi nazvy
async function include(name, file) {
  const text = (await readFile(file, "utf8")).trim();
  if (!text) throw new Error(`Prázdná licence pro ${name}`);
  const names = notices.get(text) ?? [];
  names.push(name);
  notices.set(text, names);
}

await include("bodhq.cz", join(root, "LICENSE"));
for (const [name, file] of Object.entries({
  next: "license.md",
  react: "LICENSE",
  "lucide-react": "LICENSE",
  "react-dom": "LICENSE",
  scheduler: "LICENSE",
  "styled-jsx": "license.md",
  "@swc/helpers": "LICENSE",
  tslib: "LICENSE.txt",
})) {
  const manifest = JSON.parse(await readFile(join(packages, name, "package.json"), "utf8"));
  await include(`${name} ${manifest.version}`, join(packages, name, file));
}

// Next.js dodava i vlastni kopie knihoven uvnitr balicku
const files = await readdir(compiled, { recursive: true });
for (const file of files.sort()) {
  if (/(^|[/\\])(licen[cs]e|notice|copying)(\.(md|txt))?$/i.test(file)) {
    await include(`Next.js / ${dirname(file)}`, join(compiled, file));
  }
}

// polyfill obsahuje odkaz na licenci core-js, vlastni text v nem neni
const polyfill = await readFile(join(next, "dist/build/polyfills/polyfill-nomodule.js"), "utf8");
const version = polyfill.match(/core-js\/blob\/v(\d+\.\d+\.\d+)\/LICENSE/)?.[1];
if (!version) throw new Error("Ověřte licenci polyfillu Next.js.");
await include(`core-js ${version}`, join(root, "licenses", `core-js-${version}.txt`));

const sections = Array.from(notices, ([text, names]) => `${names.join(", ")}\n\n${text}`);
sections.unshift(
  "Licence webu bodhq.cz a oznámení knihoven\n\n" +
    "Přehled zahrnuje i knihovny dodané s Next.js, které se používají jen při sestavení " +
    "nebo na serveru. Do prohlížeče se načítá pouze část uvedených knihoven.",
);
const output = join(root, "public/licenses");
await mkdir(output, { recursive: true });
await writeFile(join(output, "site.txt"), `${sections.join("\n\n\n")}\n`);
