import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const pins = JSON.parse(readFileSync(join(import.meta.dirname, "sources.json"), "utf8"));
const local = process.argv[2] && resolve(process.argv[2]);
for (const name of ["brand", "catalog"]) {
  const sha = pins[name];
  if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error(`Neplatná revize pro ${name}.`);
  console.log(name, sha);
  const dir = mkdtempSync(join(tmpdir(), "bod-source-"));
  try {
    const git = (...args) => execFileSync("git", args, { cwd: dir, stdio: "inherit" });
    git("init", "--quiet");
    git("fetch", "--quiet", "--no-tags", "--depth=1", local || "https://github.com/bodhq/bod.git", sha);
    git("checkout", "--quiet", "--detach", sha);
    execFileSync(process.execPath, [join(import.meta.dirname, `sync-${name}.mjs`), dir, "--check"], {
      stdio: "inherit",
    });
  } catch {
    console.error(`Kontrola ${name} selhala pro revizi ${sha}.`);
    process.exitCode = 1;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
