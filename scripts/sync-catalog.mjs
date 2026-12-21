import { communityIndex } from "../src/content/vendor/community-index.ts";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const source = resolve(process.argv.slice(2).find((arg) => arg !== "--check") ?? resolve(root, "../bod"));
const read = async (path) => JSON.parse(await readFile(resolve(source, path), "utf8"));
const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isText = (value) => typeof value === "string" && value.trim().length > 0;
const isModuleId = (id) => typeof id === "string" && /^[a-z][a-z0-9_]*$/.test(id);

// nazvy jadra a cile odkazu na strance nesmeji kolidovat s identifikatory
const reserved = new Set(["core", "bod", "content", "komunita"]);
const modules = new Map();

// nacitame pouze data z mistni kopie. zadny vstup modulu se nespousti
for (const dir of await readdir(resolve(source, "modules"), { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith(".")) continue;
  const { id, title, requires, format } = await read(`modules/${dir.name}/module.json`);
  if (format !== 1 || dir.name !== id || !isModuleId(id) || reserved.has(id) ||
      !isText(title) || !Array.isArray(requires) || !requires.every(isModuleId) ||
      requires.length !== new Set(requires).size) {
    throw new Error(`Neplatný manifest agendy ${dir.name}.`);
  }
  modules.set(id, { title, requires });
}
if (!modules.size) throw new Error("Zdroj neobsahuje žádné agendy.");

// klavesnice zobrazuje i neprima propojeni, seznam agend jen prime zavislosti
const resolved = new Map([["core", []]]);
const visiting = new Set();
function dependencies(id) {
  const item = modules.get(id);
  if (!item || visiting.has(id)) throw new Error(`Chybějící nebo cyklická závislost ${id}.`);
  if (resolved.has(id)) return resolved.get(id);
  visiting.add(id);
  const all = new Set(["core"]);
  for (const required of item.requires) {
    for (const dependency of dependencies(required)) all.add(dependency);
    all.add(required);
  }
  visiting.delete(id);
  resolved.set(id, [...all]);
  return resolved.get(id);
}

const application = "apps/web/src/application";
// kopii validatoru lze menit jen po kontrole, z ciziho stromu cteme vyhradne data
const validator = "community-index.ts";
const upstream = await readFile(resolve(source, application, "module-library", validator));
const local = await readFile(resolve(root, "src/content/vendor", validator));
if (!upstream.equals(local)) throw new Error("Změnil se kontrakt registru. Před synchronizací porovnejte obě verze.");
const community = communityIndex(await read(`${application}/module-library/community.json`), modules.keys());
const groups = await read(`${application}/module-library/plans.json`);
const messages = await read(`${application}/i18n/plans-cs.json`);
function message(key) {
  if (!isText(messages[key])) throw new Error(`Chybí český popis ${key}.`);
  return messages[key];
}

if (!isRecord(groups) || !isRecord(messages)) throw new Error("Neplatný seznam integrací.");
const ids = new Set([...reserved, ...modules.keys()]);
const planned = [];
for (const [purpose, group] of Object.entries(groups)) {
  if (!isRecord(group)) throw new Error(`Neplatná skupina ${purpose}.`);
  const category = message(`category.${purpose}`);
  for (const [id, name] of Object.entries(group)) {
    if (!/^[a-z][a-z0-9_-]*$/.test(id) || ids.has(id) || !isText(name)) {
      throw new Error(`Neplatný plán integrace ${id}.`);
    }
    ids.add(id);
    planned.push({ id, name, purpose, category, scope: message(`scope.${id}`), limit: message(`limit.${id}`) });
  }
}

const entries = [...modules].sort(([a], [b]) => a.localeCompare(b, "en"));
const catalog = {
  modules: Object.fromEntries(entries),
  requirements: { core: [], ...Object.fromEntries(entries.map(([id]) => [id, dependencies(id)])) },
  planned,
  community,
};
const output = resolve(root, "src/content/catalog.json");
const content = JSON.stringify(catalog, null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (content !== await readFile(output, "utf8")) throw new Error("Katalog se liší od zdrojů.");
} else {
  await writeFile(output, content);
}
