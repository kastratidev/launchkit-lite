/**
 * Post-build fix for static exports built on Windows.
 *
 * Next.js writes small prefetch files for client-side navigation, named like
 * `__next.work.$d$slug.__PAGE__.txt`. On Windows, Next.js 16.5 writes them as
 * nested folders instead (`__next.work/$d$slug/__PAGE__.txt`), so the browser
 * cannot find them and clicking from the home page to a project page fails.
 *
 * This script flattens those folders back into the expected file names.
 * On macOS and Linux there is nothing to fix and it does nothing.
 * It runs automatically after `npm run build` (see "postbuild" in package.json).
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.argv[2] ?? "out");
let fixed = 0;

async function filesIn(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await filesIn(full)));
    else files.push(full);
  }
  return files;
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (!e.isDirectory()) continue;
    if (e.name.startsWith("__next.")) {
      for (const file of await filesIn(full)) {
        const flat = [e.name, ...path.relative(full, file).split(path.sep)].join(".");
        await fs.copyFile(file, path.join(dir, flat));
        fixed++;
      }
      await fs.rm(full, { recursive: true, force: true });
    } else if (e.name !== "_next") {
      await walk(full);
    }
  }
}

try {
  await walk(outDir);
  if (fixed > 0) console.log(`fix-export-paths: flattened ${fixed} prefetch file(s) in ${outDir}`);
} catch (err) {
  if (err.code !== "ENOENT") throw err;
}
