import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/product-types";
import { ui } from "@/lib/ui";
import { Price } from "./Price";

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden rounded-box bg-surface">
        {p.images[0] && <Image src={p.images[0]} alt="" width={600} height={750} sizes="(min-width: 768px) 25vw, 50vw" className="h-full w-full object-cover" />}
      </div>
      <h3 className="mt-3 font-semibold underline-offset-4 group-hover:underline">{p.name}</h3>
      <Price product={p} />
      {p.stock === 0 && <p className="text-muted">{ui.soldOut}</p>}
    </Link>
  );
}
