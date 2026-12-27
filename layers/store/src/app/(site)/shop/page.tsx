import type { Metadata } from "next";
import { ShopGrid } from "@/components/store/ShopGrid";
import { getProducts } from "@/lib/products";
import { ui } from "@/lib/ui";

export const metadata: Metadata = { title: ui.shop };

export default async function ShopPage() {
  return (
    <div className="wrap py-10 md:py-16">
      <h1 className="heading">{ui.shop}</h1>
      <ShopGrid products={await getProducts()} />
    </div>
  );
}
