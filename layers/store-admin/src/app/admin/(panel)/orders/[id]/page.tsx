import { notFound } from "next/navigation";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";
import { OrderItems } from "@/components/store/OrderItems";
import { Totals } from "@/components/store/Totals";
import { formatDate } from "@/lib/admin-ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { isCard, type Order } from "@/lib/orders";
import { storeUi as s } from "@/lib/store-ui";
import { setOrderPaid, setOrderStatus } from "../../../store-actions";

export default async function OrderAdminPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();
  const [order] = await db()<Order[]>`select * from orders where id = ${Number(id)}`;
  if (!order) notFound();
  const c = order.customer;
  return (
    <div className="grid max-w-3xl gap-8">
      <div>
        <h1 className="text-3xl">{s.order} {order.id}</h1>
        <p className="text-muted">{formatDate(order.created_at)}</p>
      </div>
      {order.paid && order.status === "cancelled" && isCard(order.method) && <p role="alert" className="border-s-4 border-ink ps-4 font-bold">{s.paidCancelled}</p>}
      <section>
        <h2 className="text-xl">{s.customer}</h2>
        <p>{c.name}</p>
        <p><a href={`tel:${c.phone}`} dir="ltr" className="underline underline-offset-4">{c.phone}</a></p>
        {c.email && <p><a href={`mailto:${c.email}`} className="underline underline-offset-4">{c.email}</a></p>}
        <p className="whitespace-pre-line">{c.city}, {c.address}</p>
        {c.notes && <p className="mt-2 whitespace-pre-line text-muted">{c.notes}</p>}
      </section>
      <section className="grid gap-4 rounded-box bg-surface p-6">
        <h2 className="text-xl">{s.items}</h2>
        <OrderItems items={order.items} />
        <Totals subtotal={order.subtotal} shipping={order.shipping} />
      </section>
      <section>
        <h2 className="text-xl">{s.state}</h2>
        <OrderStatusForm key={order.status} status={order.status} action={setOrderStatus.bind(null, order.id)} />
        <p className="mt-4">{s.methods[order.method]}: <strong>{order.paid ? s.paid : s.unpaid}</strong></p>
        <form action={setOrderPaid.bind(null, order.id, !order.paid)}><button className="py-2 underline underline-offset-4">{order.paid ? s.markUnpaid : s.markPaid}</button></form>
      </section>
    </div>
  );
}
