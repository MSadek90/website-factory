import Image from "next/image";
import type { Product } from "@/lib/product-types";
import { AddToCart } from "./AddToCart";
import { Price } from "./Price";

export function ProductView({ product: p }: { product: Product }) {
  return (
    <div className="wrap grid gap-10 py-10 md:grid-cols-2 md:gap-16 md:py-16">
      <div className="grid gap-4">
        {p.images.map((src, i) => (
          <Image key={src} src={src} alt={i === 0 ? p.name : ""} width={900} height={1125} priority={i === 0} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5] w-full rounded-box bg-surface object-cover" />
        ))}
      </div>
      <div className="md:sticky md:top-28 md:self-start">
        <h1 className="heading">{p.name}</h1>
        <div className="mt-2 text-xl"><Price product={p} /></div>
        <p className="mt-5 max-w-[60ch] whitespace-pre-line text-muted">{p.description}</p>
        <AddToCart product={p} />
      </div>
    </div>
  );
}
