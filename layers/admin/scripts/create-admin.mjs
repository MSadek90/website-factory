// Creates an admin, or sets a new password for an existing one.
import { existsSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import postgres from "postgres";
import { hashPassword, MIN_PASSWORD } from "../src/lib/password.mjs";

if (existsSync(".env")) process.loadEnvFile(".env");

let email = process.env.ADMIN_EMAIL;
let password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  email ||= await rl.question("Admin email: ");
  password ||= await rl.question(`Password (${MIN_PASSWORD}+ characters): `);
  rl.close();
}
email = email.trim().toLowerCase();
if (!/^\S+@\S+\.\S+$/.test(email) || password.length < MIN_PASSWORD) {
  console.error(`Need a valid email and a password of at least ${MIN_PASSWORD} characters.`);
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });
try {
  const [admin] = await sql`
    insert into admins (email, password_hash) values (${email}, ${await hashPassword(password)})
    on conflict (email) do update set password_hash = excluded.password_hash returning id`;
  await sql`delete from sessions where admin_id = ${admin.id}`;
  console.log(`admin ready: ${email}`);
} finally {
  await sql.end();
}
