// Turns a client's choices into a complete, independent website.
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { siteReadme } from "./readme.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const presets = ["real-estate", "store", "restaurant", "clinic"];
export const paymentMethods = ["cod", "whatsapp", "paymob", "stripe"];
/** Only currencies with 100 parts, because prices are stored as whole piastres/cents. */
export const currencies = ["EGP", "SAR", "AED", "QAR", "USD", "EUR", "GBP"];

export const loadPreset = async (name) => (await import(`../presets/${name}/preset.mjs`)).default;

/** Fills in defaults and refuses combinations that would not work. */
export async function resolveOptions(input) {
  const known = ["name", "slug", "preset", "locale", "currency", "admin", "store", "payments", "phone", "whatsapp", "email", "address", "primary", "accent", "timeZone"];
  const errors = Object.keys(input).filter((key) => !known.includes(key)).map((key) => `unknown setting "${key}"`);
  const o = { locale: "ar", currency: "EGP", admin: false, timeZone: "Africa/Cairo", ...input };
  if (!o.name?.trim()) errors.push("name is required");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.slug ?? "")) errors.push("slug must be small English letters, numbers and dashes");
  if (!presets.includes(o.preset)) errors.push(`preset must be one of: ${presets.join(", ")}`);
  if (!["ar", "en"].includes(o.locale)) errors.push("locale must be ar or en");
  if (!currencies.includes(o.currency)) errors.push(`currency must be one of: ${currencies.join(", ")}`);
  if (o.whatsapp && !/^[1-9]\d{7,14}$/.test(o.whatsapp)) errors.push("whatsapp must be digits only with the country code, like 201012345678");
  for (const key of ["primary", "accent"]) if (o[key] && !/^#[0-9a-fA-F]{6}$/.test(o[key])) errors.push(`${key} must look like #1a2b3c`);
  for (const key of ["admin", "store"]) if (key in o && typeof o[key] !== "boolean") errors.push(`${key} must be true or false`);
  if (errors.length) throw new Error(errors.join("\n"));

  const preset = await loadPreset(o.preset);
  o.store ??= Boolean(preset.requiresStore);
  if (preset.requiresStore && !o.store) throw new Error(`The "${o.preset}" preset needs store: true`);
  o.payments ??= !o.store ? [] : o.admin ? ["cod", "whatsapp"] : ["whatsapp"];
  if (!Array.isArray(o.payments) || o.payments.some((p) => !paymentMethods.includes(p))) throw new Error(`payments must be a list from: ${paymentMethods.join(", ")}`);
  o.payments = [...new Set(o.payments)];
  if (o.store && !o.payments.length) throw new Error("A store needs at least one payment method");
  if (!o.store && o.payments.length) throw new Error("payments only work with store: true");
  if (o.store && !o.admin && o.payments.some((p) => p !== "whatsapp")) {
    throw new Error("Cash on delivery and card payments need admin: true, because the orders must be saved somewhere the owner can see them.\nWithout admin, use payments: [\"whatsapp\"].");
  }
  return o;
}

function layersFor(o) {
  return ["base", o.store && "store", o.admin && "admin", o.store && o.admin && "store-admin", o.payments.includes("paymob") && "pay-paymob", o.payments.includes("stripe") && "pay-stripe"].filter(Boolean);
}

/** Later layers win. null removes a key that an earlier layer added. */
function merge(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (value === null) delete target[key];
    else if (typeof value === "object" && !Array.isArray(value)) target[key] = merge(target[key] ?? {}, value);
    else target[key] = value;
  }
  return target;
}

function buildSite(o, preset) {
  const text = structuredClone(preset[o.locale]);
  const { contact } = text;
  if (o.phone) contact.phone = o.phone;
  if (o.whatsapp) contact.whatsapp = o.whatsapp;
  if (o.email) contact.email = o.email;
  if (o.address) contact.address = o.address;
  if (o.store && !text.sections.some((s) => s.type === "products")) {
    text.sections.splice(1, 0, { type: "products", id: "products", title: o.locale === "ar" ? "اطلب من المتجر" : "From the shop", text: "" });
  }
  return {
    name: o.name.trim(),
    description: text.description,
    logo: "",
    contact,
    social: { facebook: "", instagram: "", tiktok: "" },
    theme: { ...preset.theme, ...(o.primary && { primary: o.primary }), ...(o.accent && { accent: o.accent }) },
    shipping: { fee: o.store ? 50 : 0, freeOver: 0 },
    sections: text.sections.map(({ type, id, navLabel = "", ...rest }) => ({ type, id, navLabel, hidden: false, ...(type === "hero" && { imageAlt: "" }), ...rest })),
  };
}

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

export async function generate(input, target) {
  const o = await resolveOptions(input);
  const preset = await loadPreset(o.preset);
  if (existsSync(target)) throw new Error(`${relative(process.cwd(), target) || target} already exists. Nothing was changed.`);

  // Built next to the target and renamed at the end, so a failure never leaves half a site behind.
  const work = `${target}.partial`;
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  try {
    const pkg = { name: o.slug, version: "1.0.0" };
    let env = "";
    for (const layer of layersFor(o)) {
      const dir = join(root, "layers", layer);
      cpSync(dir, work, { recursive: true, filter: (src) => !["package.json", "_env.example", "node_modules", ".next"].some((f) => src === join(dir, f)) });
      if (existsSync(join(dir, "package.json"))) merge(pkg, JSON.parse(readFileSync(join(dir, "package.json"), "utf8")));
      if (existsSync(join(dir, "_env.example"))) env += `${readFileSync(join(dir, "_env.example"), "utf8").replaceAll("__SLUG__", o.slug.replaceAll("-", "_"))}\n`;
    }
    renameSync(join(work, "_gitignore"), join(work, ".gitignore"));

    const art = join(root, "presets", o.preset, "public");
    if (existsSync(art)) cpSync(art, join(work, "public"), { recursive: true });

    const write = (path, content) => {
      mkdirSync(dirname(join(work, path)), { recursive: true });
      writeFileSync(join(work, path), content);
    };
    write("content/site.json", json(buildSite(o, preset)));
    if (o.store) {
      const source = preset.products ? preset : await loadPreset("store");
      write("content/products.json", json(source.products[o.locale]));
      if (!preset.products) cpSync(join(root, "presets/store/public"), join(work, "public"), { recursive: true });
    }

    merge(pkg, { dependencies: preset.fonts.packages });
    for (const key of ["dependencies", "devDependencies"]) pkg[key] = Object.fromEntries(Object.entries(pkg[key]).sort(([a], [b]) => a.localeCompare(b)));
    write("package.json", json(pkg));
    write(".env.example", `${env.trim()}\n`);
    write(".env", `${env.trim()}\n`);

    const { fonts, radius } = preset;
    write("src/app/fonts.css", `${fonts.imports.map((f) => `@import "${f}";`).join("\n")}

:root {
  --font-heading: ${fonts.heading}, system-ui, sans-serif;
  --font-body: ${fonts.body}, system-ui, sans-serif;
  --heading-weight: ${fonts.weight};
  --box-radius: ${radius.box};
  --control-radius: ${radius.control};
}
`);
    write("src/config.ts", `type Config = {
  locale: "ar" | "en";
  currency: string;
  timeZone: string;
  store: boolean;
  payments: ("cod" | "whatsapp" | "paymob" | "stripe")[];
};

export const config: Config = ${JSON.stringify({ locale: o.locale, currency: o.currency, timeZone: o.timeZone, store: o.store, payments: o.payments }, null, 2)};
`);
    if (o.store && o.admin) {
      const cards = o.payments.filter((p) => p === "paymob" || p === "stripe");
      write("src/lib/payments/index.ts", `${cards.map((p) => `import { ${p} } from "./${p}";\n`).join("")}import type { PaymentProvider } from "./types";

/** The card payment companies this site works with. */
export const providers: Partial<Record<string, PaymentProvider>> = {${cards.length ? ` ${cards.join(", ")} ` : ""}};
`);
    }
    write("factory.json", json(o));
    write("README.md", siteReadme(o));
    renameSync(work, target);
  } catch (error) {
    rmSync(work, { recursive: true, force: true });
    throw error;
  }
  return o;
}

