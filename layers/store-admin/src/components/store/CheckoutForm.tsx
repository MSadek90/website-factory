"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { clearCart, joinCart, useCart } from "@/lib/cart";
import { placeOrder } from "@/lib/checkout-actions";
import { formatMoney, shippingFor } from "@/lib/money";
import type { Product } from "@/lib/product-types";
import { storeUi as s } from "@/lib/store-ui";
import { ui } from "@/lib/ui";
import { Totals } from "./Totals";

type Props = { products: Product[]; shippingRule: { fee: number; freeOver: number }; methods: string[]; cardMethods: string[] };

export function CheckoutForm({ products, shippingRule, methods, cardMethods }: Props) {
  const cart = useCart();
  const [method, setMethod] = useState(methods[0] ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // One key per exact order: a retry of the same details is recognised, a changed order is a new one.
  const attempt = useRef({ content: "", key: "" });

  if (!cart) return <div className="min-h-60" />;
  const items = joinCart(cart, products);
  if (!items.length && !busy) {
    return <div className="mt-6 grid justify-items-start gap-4"><p className="text-lg">{ui.emptyCart}.</p><Link href="/shop" className="btn bg-primary text-on-primary">{ui.browse}</Link></div>;
  }
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = shippingFor(subtotal, shippingRule);
  const needsEmail = cardMethods.includes(method);

  async function submit(form: FormData) {
    setBusy(true);
    setError("");
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const order = {
      method,
      expectedTotal: subtotal + shipping,
      customer: { name: field("name"), phone: field("phone"), email: field("email"), city: field("city"), address: field("address"), notes: field("notes") },
      lines: items.map(({ slug, options, quantity }) => ({ slug, options, quantity })),
    };
    const content = JSON.stringify(order);
    if (attempt.current.content !== content) attempt.current = { content, key: crypto.randomUUID() };
    try {
      const result = await placeOrder({ ...order, key: attempt.current.key });
      if ("url" in result) {
        clearCart();
        window.location.assign(result.url);
        return;
      }
      setError(result.error);
    } catch {
      setError(s.errors.failed);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); void submit(new FormData(e.currentTarget)); }} className="mt-8 grid gap-10 md:grid-cols-[1fr_21rem]">
      <div className="grid gap-8">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-3 font-display text-xl font-bold">{s.delivery}</legend>
          <label className="grid gap-1.5">{ui.yourName}<input name="name" required minLength={2} maxLength={100} autoComplete="name" className="field" /></label>
          <label className="grid gap-1.5">{ui.yourPhone}<input name="phone" required type="tel" minLength={7} maxLength={25} autoComplete="tel" className="field" /></label>
          <label className="grid gap-1.5">{s.city}<input name="city" required minLength={2} maxLength={100} autoComplete="address-level2" className="field" /></label>
          {needsEmail && <label className="grid gap-1.5">{s.emailCard}<input name="email" required type="email" maxLength={200} autoComplete="email" className="field" /></label>}
          <label className="grid gap-1.5 sm:col-span-2">{s.address}<textarea name="address" required minLength={5} maxLength={500} rows={2} autoComplete="street-address" className="field" /></label>
          <label className="grid gap-1.5 sm:col-span-2">{s.notes}<textarea name="notes" maxLength={1000} rows={2} className="field" /></label>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-display text-xl font-bold">{s.payment}</legend>
          {!methods.length && <p>{s.errors.method}</p>}
          {methods.map((m) => (
            <label key={m} className="flex min-h-14 cursor-pointer items-center gap-3 border-b border-line">
              <input type="radio" name="method" value={m} checked={m === method} onChange={() => setMethod(m)} className="h-5 w-5 accent-primary" />{s.methods[m]}
            </label>
          ))}
        </fieldset>
      </div>
      <div className="grid gap-5 self-start rounded-box bg-surface p-6">
        <ul className="grid gap-2">
          {items.map((i) => (
            <li key={i.key} className="flex justify-between gap-4">
              <span>{i.quantity} × {i.product.name} <span className="text-muted">{Object.values(i.options).join("، ")}</span></span>
              <span className="shrink-0">{formatMoney(i.product.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <Totals subtotal={subtotal} shipping={shipping} />
        {error && <p role="alert" className="font-semibold">{error}</p>}
        <button disabled={busy || !method} className="btn bg-primary text-on-primary">{busy ? s.placing : s.place}</button>
        <Link href="/cart" className="text-center underline underline-offset-4">{s.backToCart}</Link>
      </div>
    </form>
  );
}
