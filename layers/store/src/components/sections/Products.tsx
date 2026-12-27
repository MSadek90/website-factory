import Link from "next/link";
import { ProductCard } from "@/components/store/ProductCard";
import type { SectionOf } from "@/lib/content-schema";
import { getProducts } from "@/lib/products";
import { ui } from "@/lib/ui";

export async function Products({ section: s }: { section: SectionOf<"products"> }) {
  const all = await getProducts();
  const featured = all.filter((p) => p.featured);
  const shown = (featured.length ? featured : all).slice(0, 8);
  // The first product is large when the rest still fill their rows.
  const large = shown.length % 3 === 0;
  return (
    <section id={s.id} className="section">
      <div>
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="heading reveal">{s.title}</h2>
            <p className="mt-2 max-w-[60ch] text-muted">{s.text}</p>
          </div>
          <Link href="/shop" className="btn bg-surface">{ui.viewAll}</Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-2 gap-y-6 px-2 md:mt-14 md:gap-x-3 md:px-3 lg:grid-cols-3">
          {shown.map((p, i) => <li key={p.slug} className={i === 0 && large ? "lg:col-span-2 lg:row-span-2" : ""}><ProductCard product={p} large={i === 0 && large} /></li>)}
        </ul>
      </div>
    </section>
  );
}
