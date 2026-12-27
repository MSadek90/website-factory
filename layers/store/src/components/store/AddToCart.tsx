"use client";
import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import type { Product } from "@/lib/product-types";
import { ui } from "@/lib/ui";
import { Quantity } from "./Quantity";

export function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  if (product.stock === 0) return <p className="mt-6 text-lg font-semibold">{ui.soldOut}</p>;

  function submit(form: FormData) {
    addToCart({ slug: product.slug, quantity, options: Object.fromEntries(product.options.map((o) => [o.name, String(form.get(o.name))])) });
    setAdded(true);
  }

  // onSubmit rather than action: an action would reset the chosen options after adding.
  return (
    <form className="mt-6 grid justify-items-start gap-5" onChange={() => setAdded(false)} onSubmit={(e) => { e.preventDefault(); submit(new FormData(e.currentTarget)); }}>
      {product.options.map((option) => (
        <fieldset key={option.name}>
          <legend className="mb-2 font-semibold">{option.name}</legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => (
              <label key={value} className="grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-control border border-line px-4 has-checked:border-primary has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary-text">
                <input type="radio" name={option.name} value={value} required className="sr-only" />
                {value}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {product.stock !== null && product.stock <= 5 && <p>{ui.only(product.stock)}</p>}
      <div className="flex flex-wrap gap-3">
        <Quantity value={quantity} max={product.stock} onChange={(n) => { setQuantity(n); setAdded(false); }} label={product.name} />
        <button className="btn bg-primary text-on-primary">{ui.addToCart}</button>
      </div>
      <p role="status">
        {added && <>{ui.added}. <Link href="/cart" className="font-semibold underline underline-offset-4">{ui.viewCart}</Link></>}
      </p>
    </form>
  );
}
