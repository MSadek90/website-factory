import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { storeUi as s } from "@/lib/store-ui";

type Row = { slug: string; name: string; price: number; stock: number | null; active: boolean; images: string[] };

export default async function ProductsPage() {
  await requireAdmin();
  const rows = await db()<Row[]>`select slug, name, price, stock, active, images from products order by id desc`;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">{s.products}</h1>
        <Link href="/admin/products/new" className="btn bg-primary text-on-primary">{s.newProduct}</Link>
      </div>
      {!rows.length && <p className="mt-6 text-muted">{s.noProducts}</p>}
      <ul className="mt-6">
        {rows.map((p) => (
          <li key={p.slug}>
            <Link href={`/admin/products/${p.slug}`} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b border-line py-3 hover:bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.images[0] ? <img src={p.images[0]} alt="" loading="lazy" className="aspect-square w-full rounded-box object-cover" /> : <span />}
              <span className="font-semibold">{p.name} {!p.active && <span className="font-normal text-muted">({s.inactive})</span>}</span>
              <span className="text-end">{formatMoney(p.price)}{p.stock !== null && <span className="block text-muted">× {p.stock}</span>}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
