import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { generate, resolveOptions } from "../bin/generate.mjs";

const dir = mkdtempSync(join(tmpdir(), "factory-test-"));
after(() => rmSync(dir, { recursive: true, force: true }));
const client = { name: "Test", slug: "test", preset: "clinic" };

test("refuses choices that cannot work", async () => {
  await assert.rejects(resolveOptions({ ...client, slug: "../escape" }), /slug/);
  await assert.rejects(resolveOptions({ ...client, preset: "nope" }), /preset/);
  await assert.rejects(resolveOptions({ ...client, colour: "#000000" }), /unknown setting "colour"/);
  await assert.rejects(resolveOptions({ ...client, admin: "yes" }), /true or false/);
  await assert.rejects(resolveOptions({ ...client, payments: ["cod"] }), /store: true/);
  await assert.rejects(resolveOptions({ ...client, store: true, payments: ["cod"] }), /admin: true/);
  await assert.rejects(resolveOptions({ ...client, store: true, admin: true, currency: "KWD" }), /currency/);
  await assert.rejects(resolveOptions({ ...client, whatsapp: "01012345678" }), /country code/);
});

test("a site carries only the parts the client asked for", async () => {
  await generate(client, join(dir, "plain"));
  await generate({ ...client, store: true, admin: true, payments: ["paymob"] }, join(dir, "full"));
  const has = (site, path) => existsSync(join(dir, site, path));
  for (const path of ["src/app/admin", "src/lib/db.ts", "content/products.json", "src/lib/payments"]) {
    assert.equal(has("plain", path), false, path);
    assert.equal(has("full", path), true, path);
  }
  assert.equal(has("full", "src/lib/payments/stripe.ts"), false);
  assert.ok(!readFileSync(join(dir, "plain/package.json"), "utf8").includes("postgres"));
  assert.ok(readFileSync(join(dir, "full/.env.example"), "utf8").includes("PAYMOB_HMAC_SECRET"));
});

test("the client's details land in the content", async () => {
  await generate({ ...client, whatsapp: "201012345678", primary: "#aa2200" }, join(dir, "details"));
  const site = JSON.parse(readFileSync(join(dir, "details/content/site.json"), "utf8"));
  assert.equal(site.contact.whatsapp, "201012345678");
  assert.equal(site.theme.primary, "#aa2200");
});

test("never overwrites a site that already exists", async () => {
  await assert.rejects(generate(client, join(dir, "plain")), /already exists/);
});
