import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/product-types";
import { ui } from "@/lib/ui";
import { Price } from "./Price";

export function ProductCard({ product: p, large = false }: { product: Product; large?: boolean }) {
  const off = p.compareAt && p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const label = p.stock === 0 ? ui.soldOut : off > 0 ? `${ui.save} ${off}%` : "";
  return (
    <Link href={`/product/${p.slug}`} className={`group flex flex-col ${large ? "lg:h-full" : ""}`}>
      <div className={`relative aspect-[4/5] lg:aspect-square overflow-hidden rounded-box bg-surface ${large ? "lg:aspect-auto lg:flex-1" : ""}`}>
        {p.images[0] && <Image src={p.images[0]} alt="" fill sizes={large ? "(min-width: 1024px) 66vw, 50vw" : "(min-width: 1024px) 33vw, 50vw"} className="zoom object-cover" />}
        {label && <p className="absolute start-3 top-3 rounded-full bg-background px-3.5 py-1 font-semibold text-ink">{label}</p>}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 px-2 pt-4 pb-2 text-lg">
        <h3 className="font-medium underline-offset-4 group-hover:underline">{p.name}</h3>
        <Price product={p} />
      </div>
    </Link>
  );
}
