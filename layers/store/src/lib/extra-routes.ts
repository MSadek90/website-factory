import { getProducts } from "./products";

export async function getExtraRoutes(): Promise<string[]> {
  return ["/shop", ...(await getProducts()).map((p) => `/product/${p.slug}`)];
}
