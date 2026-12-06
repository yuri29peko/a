import { spawnSync } from "node:child_process";
import { writeFile, readFile } from "node:fs/promises";
import { collectPrecache } from "./precache.mjs";
import path from "node:path";
import sharp from "sharp";

for (const name of ["pachinko-cabinet-v2", "musou-eigo-logo-v1", "fill-blank-instruction-v1"]) {
  const input = path.resolve("public", "assets", `${name}.png`);
  const output = path.resolve("public", "assets", `${name}.webp`);
  const info = await sharp(input).resize({ width: 1024, withoutEnlargement: true }).webp({ quality: 88, effort: 6 }).toFile(output);
  console.log(`${name}.webp: ${Math.round(info.size / 1024)} KB`);
}

const result = spawnSync(process.execPath, [path.resolve("node_modules/next/dist/bin/next"), "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    STATIC_EXPORT: "true",
    NEXT_PUBLIC_STATIC_EXPORT: "true",
    NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH || "/a",
    NEXT_TELEMETRY_DISABLED: "1",
  },
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
await writeFile(path.resolve("out/.nojekyll"), "");

const precache = await collectPrecache(path.resolve("out"));
await writeFile(path.resolve("out/precache.json"), JSON.stringify(precache));
const worker = await readFile(path.resolve("public/sw.js"), "utf8");
await writeFile(path.resolve("out/sw.js"), worker.replace("__BUILD_ID__", String(Date.now())));
console.log(`Offline precache: ${precache.length} assets`);
