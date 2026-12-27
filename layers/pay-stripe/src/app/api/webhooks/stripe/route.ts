import type Stripe from "stripe";
import { db } from "@/lib/db";
import { cancelOrder, recordPayment } from "@/lib/orders";
import { stripeClient } from "@/lib/payments/stripe";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY) return new Response("not configured", { status: 503 });
  let event: Stripe.Event;
  try {
    event = await stripeClient().webhooks.constructEventAsync(await request.text(), request.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response("bad signature", { status: 400 });
  }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      await recordPayment({ method: "stripe", ref: session.id, amount: session.amount_total ?? -1, currency: session.currency ?? "" });
    }
  } else if (event.type === "checkout.session.expired") {
    const [order] = await db()<{ id: number }[]>`select id from orders where method = 'stripe' and payment_ref = ${event.data.object.id}`;
    if (order) await cancelOrder(order.id, { onlyIfUnpaid: true });
  }
  return new Response("ok");
}
