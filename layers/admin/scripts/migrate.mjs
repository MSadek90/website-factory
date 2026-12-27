// Creates or updates the tables, then loads content/ into a brand new database.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import postgres from "postgres";

if (existsSync(".env")) process.loadEnvFile(".env");
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false, onnotice: () => {} });
const read = (path) => JSON.parse(readFileSync(path, "utf8"));

try {
  await sql.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(727274)`; // two deploys at once must not both migrate
    await tx`create table if not exists migrations (name text primary key, applied_at timestamptz not null default now())`;
    const applied = new Set((await tx`select name from migrations`).map((r) => r.name));
    for (const name of readdirSync("db/migrations").filter((f) => f.endsWith(".sql")).sort()) {
      if (applied.has(name)) continue;
      await tx.unsafe(readFileSync(`db/migrations/${name}`, "utf8")).simple();
      await tx`insert into migrations (name) values (${name})`;
      console.log(`applied ${name}`);
    }

    const [existing] = await tx`select 1 from site_content where id = 1`;
    if (existing) return;
    await tx`insert into site_content (id, data) values (1, ${tx.json(read("content/site.json"))})`;
    if (existsSync("content/products.json")) {
      for (const p of read("content/products.json")) {
        await tx`
          insert into products (slug, name, description, price, compare_at, category, images, options, stock, featured, active)
          values (${p.slug}, ${p.name}, ${p.description}, ${Math.round(p.price * 100)},
            ${p.compareAt === null ? null : Math.round(p.compareAt * 100)}, ${p.category},
            ${tx.json(p.images)}, ${tx.json(p.options)}, ${p.stock}, ${p.featured}, ${p.active})`;
      }
    }
    console.log("loaded the starting content");
  });
  console.log("database is ready");
} finally {
  await sql.end();
}
