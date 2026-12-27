import { z } from "zod";
import raw from "@content/products.json";
import { toMinor } from "./money";
import { productInput, type Product } from "./product-types";

const products: Product[] = z
  .array(productInput)
  .parse(raw)
  .filter((p) => p.active)
  .map(({ active: _active, ...p }) => ({ ...p, price: toMinor(p.price), compareAt: p.compareAt === null ? null : toMinor(p.compareAt) }));

/** Products come from content/products.json. */
export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}
