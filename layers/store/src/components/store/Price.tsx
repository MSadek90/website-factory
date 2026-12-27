import { formatMoney } from "@/lib/money";
import type { Product } from "@/lib/product-types";
import { ui } from "@/lib/ui";

export function Price({ product }: { product: Pick<Product, "price" | "compareAt"> }) {
  const reduced = product.compareAt !== null && product.compareAt > product.price;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-bold">{formatMoney(product.price)}</span>
      {reduced && <s className="text-muted"><span className="sr-only">{ui.was} </span>{formatMoney(product.compareAt!)}</s>}
    </p>
  );
}
