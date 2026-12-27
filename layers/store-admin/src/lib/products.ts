import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { db } from "./db";
import type { Product } from "./product-types";

/** Products come from the database, where the admin panel saves them. */
export const getProducts = cache(async (): Promise<Product[]> => {
  await connection();
  return db()<Product[]>`
    select slug, name, description, price, compare_at as "compareAt", category, images, options, stock, featured
    from products where active order by id desc`;
});

export const getProduct = cache(async (slug: string): Promise<Product | undefined> => {
  await connection();
  const [product] = await db()<Product[]>`
    select slug, name, description, price, compare_at as "compareAt", category, images, options, stock, featured
    from products where active and slug = ${slug}`;
  return product;
});
