#!/usr/bin/env node
// npm run new                              asks the questions
// npm run new -- clients/some-client.json  reads the answers from a file
import { readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { currencies, generate, loadPreset, paymentMethods, presets, resolveOptions } from "./generate.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

async function ask() {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  rl.on("close", () => { if (!finished) process.exit(1); });
  let finished = false;
  const text = async (question, { fallback = "", test = () => true, hint = "" } = {}) => {
    for (;;) {
      const answer = (await rl.question(`${question}${fallback ? ` [${fallback}]` : ""}: `)).trim() || fallback;
      if (test(answer)) return answer;
      console.log(`  ${hint}`);
    }
  };
  const yes = async (question, fallback) => /^y/i.test(await text(`${question} (y/n)`, { fallback: fallback ? "y" : "n", test: (a) => /^(y|yes|n|no)$/i.test(a), hint: "Type y or n" }));
  const pick = async (question, options) => {
    console.log(`\n${question}`);
    options.forEach(([, label], i) => console.log(`  ${i + 1}) ${label}`));
    return options[Number(await text("Number", { fallback: "1", test: (a) => options[Number(a) - 1], hint: `Type a number from 1 to ${options.length}` })) - 1][0];
  };

  const o = {};
  o.name = await text("Client or business name", { test: Boolean, hint: "A name is required" });
  o.slug = await text("Folder name, in English (like nile-homes)", { test: (a) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(a), hint: "Small English letters, numbers and dashes only" });
  const labels = await Promise.all(presets.map(async (p) => [p, (await loadPreset(p)).label]));
  o.preset = await pick("What kind of business?", labels);
  o.locale = await pick("Site language?", [["ar", "Arabic"], ["en", "English"]]);
  o.store = (await loadPreset(o.preset)).requiresStore || (await yes("\nSell products online?", false));
  o.admin = await yes("Admin panel, so the client edits the site without you?", o.store);
  if (o.store) {
    o.currency = await text("Currency", { fallback: "EGP", test: (a) => currencies.includes(a), hint: currencies.join(", ") });
    if (o.admin) {
      const names = { cod: "Cash on delivery", whatsapp: "WhatsApp", paymob: "Paymob (cards and wallets)", stripe: "Stripe (cards)" };
      o.payments = [];
      while (!o.payments.length) for (const m of paymentMethods) if (await yes(`Accept ${names[m]}?`, m === "cod")) o.payments.push(m);
    } else console.log("Without an admin panel, orders go to the client's WhatsApp.");
  }
  o.whatsapp = await text("WhatsApp with country code, like 201012345678 (Enter to add later)", { test: (a) => !a || /^[1-9]\d{7,14}$/.test(a), hint: "Digits only, with the country code" });
  if (o.whatsapp) o.phone = `+${o.whatsapp}`;
  o.primary = await text("Brand colour, like #123F41 (Enter to keep the preset's)", { test: (a) => !a || /^#[0-9a-fA-F]{6}$/.test(a), hint: "# and six letters or numbers" });
  finished = true;
  rl.close();
  return Object.fromEntries(Object.entries(o).filter(([, value]) => value !== ""));
}

try {
  const file = process.argv[2];
  const options = await resolveOptions(file ? JSON.parse(readFileSync(file, "utf8")) : await ask());
  const target = join(root, "sites", options.slug);
  await generate(options, target);
  const steps = [`cd ${relative(process.cwd(), target)}`, "npm install", ...(options.admin ? ["npm run db      (after setting DATABASE_URL in .env)", "npm run admin"] : []), "npm run dev"];
  console.log(`\nDone: ${relative(process.cwd(), target)}\n\nNext:\n${steps.map((s) => `  ${s}`).join("\n")}\n\nThe site's README.md explains each step.`);
} catch (error) {
  console.error(`\n${error.message}`);
  process.exit(1);
}
