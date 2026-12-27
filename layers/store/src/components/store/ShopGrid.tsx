"use client";
import { useState } from "react";
import type { Product } from "@/lib/product-types";
import { ui } from "@/lib/ui";
import { ProductCard } from "./ProductCard";

export function ShopGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const shown = category ? products.filter((p) => p.category === category) : products;
  if (!products.length) return <p className="mt-8 text-muted">{ui.noProducts}</p>;
  return (
    <>
      {categories.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {["", ...categories].map((c) => (
            <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)} className="min-h-11 rounded-control border border-line px-4 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-primary">
              {c || ui.all}
            </button>
          ))}
        </div>
      )}
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {shown.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
      </ul>
    </>
  );
}
