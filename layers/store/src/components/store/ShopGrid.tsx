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
            <button key={c} aria-pressed={c === category} onClick={() => setCategory(c)} className="chip">
              {c || ui.all}
            </button>
          ))}
        </div>
      )}
      <ul className="mt-8 grid grid-cols-2 gap-x-2 gap-y-6 md:gap-x-3 lg:grid-cols-3">
        {shown.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
      </ul>
    </>
  );
}
