import type { Metadata } from "next";
import { CheckoutForm } from "@/components/store/CheckoutForm";
import { getSite } from "@/lib/content";
import { availableMethods, isCard } from "@/lib/orders";
import { getProducts } from "@/lib/products";
import { storeUi } from "@/lib/store-ui";

export const metadata: Metadata = { title: storeUi.checkout, robots: { index: false } };

export default async function CheckoutPage() {
  const [site, products] = await Promise.all([getSite(), getProducts()]);
  const methods = availableMethods();
  return (
    <div className="wrap min-h-[60vh] py-10 md:py-16">
      <h1 className="heading">{storeUi.checkout}</h1>
      <CheckoutForm products={products} shippingRule={site.shipping} methods={methods} cardMethods={methods.filter(isCard)} />
    </div>
  );
}
