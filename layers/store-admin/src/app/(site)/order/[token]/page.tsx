import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OrderItems } from "@/components/store/OrderItems";
import { PayButton } from "@/components/store/PayButton";
import { Totals } from "@/components/store/Totals";
import { getSite } from "@/lib/content";
import { formatMoney } from "@/lib/money";
import { getOrderByToken, isCard } from "@/lib/orders";
import { storeUi as s } from "@/lib/store-ui";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = { title: s.order, robots: { index: false }, referrer: "no-referrer" };

type Props = { params: Promise<{ token: string }>; searchParams: Promise<{ payment?: string }> };

export default async function OrderPage({ params, searchParams }: Props) {
  const [order, site] = await Promise.all([getOrderByToken((await params).token), getSite()]);
  if (!order) notFound();
  const cancelled = order.status === "cancelled";
  const awaiting = !cancelled && isCard(order.method) && !order.paid;
  const message = [
    `${s.order} ${order.id}`,
    ...order.items.map((i) => `- ${i.quantity} × ${i.name} ${Object.values(i.options).join("، ")}`.trimEnd()),
    formatMoney(order.total),
    `${order.customer.name}, ${order.customer.city}`,
  ].join("\n");
  return (
    <div className="wrap max-w-2xl py-10 md:py-16">
      <h1 className="heading">{cancelled ? s.status.cancelled : awaiting ? s.awaiting : s.thanks}</h1>
      <p className="mt-2 text-lg">{s.order} {order.id}. {s.status[order.status]}{isCard(order.method) && `, ${order.paid ? s.paid : s.unpaid}`}.</p>
      <div className="mt-6 grid justify-items-start gap-4">
        {cancelled && <p>{s.cancelledText}</p>}
        {awaiting && <><p>{s.awaitingText}</p><PayButton token={order.token} failed={(await searchParams).payment === "failed"} /></>}
        {order.method === "whatsapp" && !cancelled && <a href={whatsappUrl(site.contact.whatsapp, message)} className="btn bg-primary text-on-primary">{s.sendWhatsapp}</a>}
      </div>
      <div className="mt-8 grid gap-5 rounded-box bg-surface p-6">
        <OrderItems items={order.items} />
        <Totals subtotal={order.subtotal} shipping={order.shipping} />
      </div>
      <p className="mt-6 text-muted">{s.methods[order.method]}. {s.keepLink}</p>
    </div>
  );
}
