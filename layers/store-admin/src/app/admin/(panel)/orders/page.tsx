import Link from "next/link";
import { Pager, pageFrom, PAGE_SIZE } from "@/components/admin/Pager";
import { formatDate } from "@/lib/admin-ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/money";
import { cancelAbandoned, isCard, type Order } from "@/lib/orders";
import { storeUi as s } from "@/lib/store-ui";

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requireAdmin();
  await cancelAbandoned();
  const page = pageFrom((await searchParams).page);
  const rows = await db()<Order[]>`select * from orders order by id desc limit ${PAGE_SIZE + 1} offset ${(page - 1) * PAGE_SIZE}`;
  return (
    <>
      <h1 className="text-3xl">{s.orders}</h1>
      {!rows.length && <p className="mt-6 text-muted">{s.noOrders}</p>}
      <ul className="mt-6">
        {rows.slice(0, PAGE_SIZE).map((o) => (
          <li key={o.id}>
            <Link href={`/admin/orders/${o.id}`} className="grid grid-cols-2 gap-x-6 gap-y-1 border-b border-line py-4 hover:bg-surface lg:grid-cols-[5rem_1fr_1fr_1fr_auto]">
              <span className="font-bold">{o.id}</span>
              <span>{o.customer.name}, {o.customer.city}</span>
              <span className="font-semibold">{s.status[o.status]}</span>
              <span>{s.methods[o.method]}, {o.paid ? s.paid : s.unpaid}</span>
              <span className="font-bold">{formatMoney(o.total)}</span>
              <time className="col-span-full text-muted">{formatDate(o.created_at)}</time>
              {o.paid && o.status === "cancelled" && isCard(o.method) && <strong className="col-span-full">{s.paidCancelled}</strong>}
            </Link>
          </li>
        ))}
      </ul>
      <Pager page={page} more={rows.length > PAGE_SIZE} />
    </>
  );
}

