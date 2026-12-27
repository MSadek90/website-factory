import type { Metadata } from "next";
import { CartView } from "@/components/store/CartView";
import { getSite } from "@/lib/content";
import { getProducts } from "@/lib/products";
import { ui } from "@/lib/ui";

export const metadata: Metadata = { title: ui.cart, robots: { index: false } };

export default async function CartPage() {
  const [site, products] = await Promise.all([getSite(), getProducts()]);
  return (
    <div className="wrap min-h-[60vh] py-10 md:py-16">
      <h1 className="heading">{ui.cart}</h1>
      <CartView products={products} shippingRule={site.shipping} whatsapp={site.contact.whatsapp} />
    </div>
  );
}
