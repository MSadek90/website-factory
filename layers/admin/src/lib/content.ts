import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { siteSchema, type Site } from "./content-schema";
import { db } from "./db";

/** The site's content comes from the database, where the admin panel saves it. */
export const getSite = cache(async (): Promise<Site> => {
  await connection();
  const [row] = await db()`select data from site_content where id = 1`;
  if (!row) throw new Error("The database is empty. Run: npm run db");
  return siteSchema.parse(row.data);
});
