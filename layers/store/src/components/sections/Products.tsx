import Link from "next/link";
import { ProductCard } from "@/components/store/ProductCard";
import type { SectionOf } from "@/lib/content-schema";
import { getProducts } from "@/lib/products";
import { ui } from "@/lib/ui";

export async function Products({ section: s }: { section: SectionOf<"products"> }) {
  const all = await getProducts();
  const featured = all.filter((p) => p.featured);
  const shown = (featured.length ? featured : all).slice(0, 8);
  return (
    <section id={s.id} className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="heading">{s.title}</h2>
            <p className="mt-2 max-w-[60ch] text-muted">{s.text}</p>
          </div>
          <Link href="/shop" className="py-2 font-semibold underline underline-offset-4">{ui.viewAll}</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
          {shown.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
