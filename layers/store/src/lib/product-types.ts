import { z } from "zod";

const image = z.string().trim().max(1000).regex(/^\/(?!\/)/, "Images must be uploaded or start with /");

/** Prices are in the main unit here (450.50 pounds). Everywhere else they are whole piastres/cents. */
export const productInput = z.object({
  slug: z.string().trim().max(80).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Small English letters, numbers and dashes only"),
  name: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5000),
  price: z.number().min(0).max(10_000_000),
  compareAt: z.number().min(0).max(10_000_000).nullable(),
  category: z.string().trim().max(100),
  images: z.array(image).max(10),
  options: z
    .array(z.object({ name: z.string().trim().min(1).max(60), values: z.array(z.string().trim().min(1).max(60)).min(1).max(40) }))
    .max(4)
    .refine((o) => new Set(o.map((x) => x.name)).size === o.length, "Two options share the same name"),
  stock: z.number().int().min(0).max(1_000_000).nullable(),
  featured: z.boolean(),
  active: z.boolean(),
});

export type ProductInput = z.infer<typeof productInput>;

export type Product = {
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAt: number | null;
  category: string;
  images: string[];
  options: { name: string; values: string[] }[];
  /** null means the stock is not tracked */
  stock: number | null;
  featured: boolean;
};
