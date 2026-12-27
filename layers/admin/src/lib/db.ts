import "server-only";
import postgres from "postgres";

function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is missing. See .env.example");
  // prepare: false also works through the connection poolers of Neon and Supabase
  return postgres(url, { max: 10, prepare: false });
}

// Kept on globalThis so reloading in development does not open new pools.
const store = globalThis as unknown as { __sql?: ReturnType<typeof connect> };

/** Connects on first use, so the build does not need a database. */
export const db = () => (store.__sql ??= connect());
export type Tx = Parameters<Parameters<ReturnType<typeof connect>["begin"]>[1]>[0];
