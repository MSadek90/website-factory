// Generates every meaningful combination, then type-checks and builds each one. Run it after changing layers/ or presets/.
import { exec } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { generate } from "../bin/generate.mjs";

const run = promisify(exec);
const combinations = [
  { slug: "real-estate-static", preset: "real-estate" },
  { slug: "real-estate-admin", preset: "real-estate", admin: true, locale: "en" },
  { slug: "restaurant-static", preset: "restaurant" },
  { slug: "restaurant-store-paymob", preset: "restaurant", store: true, admin: true, payments: ["cod", "paymob"] },
  { slug: "clinic-static-en", preset: "clinic", locale: "en" },
  { slug: "store-static", preset: "store" },
  { slug: "store-cod-en", preset: "store", admin: true, locale: "en", currency: "USD", payments: ["cod"] },
  { slug: "store-stripe", preset: "store", admin: true, payments: ["stripe"] },
];
const out = process.argv[2] ?? mkdtempSync(join(tmpdir(), "factory-"));
const queue = [...combinations];
let failed = 0;

async function worker() {
  for (let c = queue.shift(); c; c = queue.shift()) {
    const cwd = join(out, c.slug);
    try {
      await generate({ name: c.slug, ...c }, cwd);
      const options = { cwd, maxBuffer: 1e8, env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } };
      await run("npm install --no-audit --no-fund --prefer-offline", options);
      await run("npm run typecheck", options);
      await run("npm run build", options);
      console.log(`ok      ${c.slug}`);
    } catch (error) {
      failed++;
      console.error(`FAILED  ${c.slug}\n${error.stdout ?? ""}${error.stderr ?? error.stack}`);
    }
  }
}
await Promise.all([worker(), worker(), worker()]);
if (!process.argv[2]) rmSync(out, { recursive: true, force: true });
process.exitCode = failed ? 1 : 0;
