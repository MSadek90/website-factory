import { recordPayment } from "@/lib/orders";
import { isPaid, isSigned } from "@/lib/payments/paymob";

/** Paymob calls this after every attempt. The customer's return to the site proves nothing, only this does. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (body?.type !== "TRANSACTION" || !body.obj) return new Response("ignored");
  if (!isSigned(body.obj, new URL(request.url).searchParams.get("hmac") ?? "")) return new Response("bad signature", { status: 401 });
  if (isPaid(body.obj)) {
    await recordPayment({ method: "paymob", ref: String(body.obj.order.id), amount: body.obj.amount_cents, currency: body.obj.currency });
  }
  return new Response("ok");
}
