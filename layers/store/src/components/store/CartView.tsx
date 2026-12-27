"use client";
import Image from "next/image";
import Link from "next/link";
import { joinCart, setQuantity, useCart } from "@/lib/cart";
import { formatMoney, shippingFor } from "@/lib/money";
import type { Product } from "@/lib/product-types";
import { ui } from "@/lib/ui";
import { CartAction } from "./CartAction";
import { Quantity } from "./Quantity";
import { Totals } from "./Totals";

type Props = { products: Product[]; shippingRule: { fee: number; freeOver: number }; whatsapp: string };

export function CartView({ products, shippingRule, whatsapp }: Props) {
  const cart = useCart();
  if (!cart) return <div className="min-h-60" />;
  const items = joinCart(cart, products);
  if (!items.length) {
    return (
      <div className="mt-6 grid justify-items-start gap-4">
        <p className="text-lg">{ui.emptyCart}. {ui.emptyCartText}</p>
        <Link href="/shop" className="btn bg-primary text-on-primary">{ui.browse}</Link>
      </div>
    );
  }
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = shippingFor(subtotal, shippingRule);
  return (
    <div className="mt-8 grid gap-10 md:grid-cols-[1fr_20rem]">
      <ul className="border-t border-line">
        {items.map((i) => (
          <li key={i.key} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5">
            <div className="aspect-[4/5] overflow-hidden rounded-[min(var(--box-radius),1rem)] bg-surface">
              {i.product.images[0] && <Image src={i.product.images[0]} alt="" width={180} height={225} className="h-full w-full object-cover" />}
            </div>
            <div>
              <div className="flex justify-between gap-4">
                <Link href={`/product/${i.slug}`} className="font-semibold underline-offset-4 hover:underline">{i.product.name}</Link>
                <p className="shrink-0 font-bold">{formatMoney(i.product.price * i.quantity)}</p>
              </div>
              {i.product.options.map((o) => <p key={o.name} className="text-muted">{o.name}: {i.options[o.name]}</p>)}
              <div className="mt-3 flex items-center gap-4">
                <Quantity value={i.quantity} max={i.product.stock} label={i.product.name} onChange={(n) => setQuantity(i.key, n)} />
                <button onClick={() => setQuantity(i.key, 0)} className="min-h-11 underline underline-offset-4">{ui.remove}<span className="sr-only">: {i.product.name}</span></button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="grid gap-5 self-start rounded-box bg-surface p-6">
        <Totals subtotal={subtotal} shipping={shipping} />
        <CartAction items={items} total={subtotal + shipping} whatsapp={whatsapp} />
      </div>
    </div>
  );
}
