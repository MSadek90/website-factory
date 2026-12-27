// Finds demo content that must not reach a client's live site.
import { existsSync, readFileSync } from "node:fs";

const problems = [];
if (existsSync(".env")) process.loadEnvFile(".env");

const url = process.env.NEXT_PUBLIC_SITE_URL ?? "";
if (!url.startsWith("https://")) problems.push("NEXT_PUBLIC_SITE_URL is not a real https address");

let site = JSON.parse(readFileSync("content/site.json", "utf8"));
let products = existsSync("content/products.json") ? JSON.parse(readFileSync("content/products.json", "utf8")) : [];

if (existsSync("src/lib/db.ts")) {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is missing, so the live content cannot be checked.");
    process.exit(1);
  }
  const { default: postgres } = await import("postgres");
  const sql = postgres(process.env.DATABASE_URL, { max: 1 });
  try {
    [{ data: site }] = await sql`select data from site_content where id = 1`;
    if (existsSync("content/products.json")) products = await sql`select name, images from products where active`;
  } finally {
    await sql.end();
  }
}

// Texts that tell you what to write. The contact section is skipped: there, "write your name" speaks to the visitor.
const instruction = /^(نعم\. |Yes\. )?(اكتب |Write )|^(عدّل القائمة|راجع هذه البنود|Edit this list|Review these)/;

const walk = (value, path) => {
  if (typeof value === "string") {
    if (instruction.test(value) && !path.startsWith("contactSection")) problems.push(`${path}: still an instruction (${value})`);
    if (value.startsWith("/demo/")) problems.push(`${path}: demo image (${value})`);
    if (value.replace(/\D/g, "") === "201000000000") problems.push(`${path}: demo phone number`);
    if (value.includes("example.com")) problems.push(`${path}: demo address (${value})`);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) walk(child, child?.type === "contact" ? "contactSection" : `${path}.${key}`);
  }
};
walk(site, "site");
walk(products, "products");

if (problems.length) {
  console.log(`Not ready: ${problems.length} thing(s) to fix\n`);
  for (const problem of problems) console.log(`  - ${problem}`);
  process.exit(1);
}
console.log("No demo images, phone numbers or addresses left. Still read the text, prices and names yourself.");
