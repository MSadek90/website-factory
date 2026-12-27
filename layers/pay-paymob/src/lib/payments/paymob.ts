import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { siteUrl } from "../site-url";
import { PAYMENT_MINUTES, type PaymentProvider } from "./types";

const env = () => ({
  base: process.env.PAYMOB_BASE_URL || "https://accept.paymob.com",
  secret: process.env.PAYMOB_SECRET_KEY ?? "",
  publicKey: process.env.PAYMOB_PUBLIC_KEY ?? "",
  hmac: process.env.PAYMOB_HMAC_SECRET ?? "",
  integrations: (process.env.PAYMOB_INTEGRATION_IDS ?? "").split(",").map((id) => Number(id.trim())).filter(Boolean),
});

export const paymob: PaymentProvider = {
  ready() {
    const e = env();
    return Boolean(e.secret && e.publicKey && e.hmac && e.integrations.length);
  },
  async start(order) {
    const e = env();
    const [first, ...rest] = order.customer.name.split(/\s+/);
    const response = await fetch(`${e.base}/v1/intention/`, {
      method: "POST",
      headers: { Authorization: `Token ${e.secret}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        amount: order.total,
        currency: order.currency,
        payment_methods: e.integrations,
        billing_data: {
          first_name: first, last_name: rest.join(" ") || first, phone_number: order.customer.phone, email: order.customer.email,
          city: order.customer.city, street: order.customer.address.slice(0, 200),
        },
        special_reference: `${order.id}-${Date.now()}`, // must be new on every attempt
        expiration: PAYMENT_MINUTES * 60,
        notification_url: `${siteUrl}/api/webhooks/paymob`,
        redirection_url: `${siteUrl}/order/${order.token}`,
      }),
    });
    if (!response.ok) throw new Error(`Paymob ${response.status}: ${(await response.text()).slice(0, 500)}`);
    const { client_secret, intention_order_id } = await response.json();
    if (!client_secret || !intention_order_id) throw new Error("Paymob did not return client_secret and intention_order_id");
    const query = new URLSearchParams({ publicKey: e.publicKey, clientSecret: client_secret });
    // Paymob's order id is the only reference that its signature covers, so payments are matched on it.
    return { ref: String(intention_order_id), url: `${e.base}/unifiedcheckout/?${query}` };
  },
};

type Transaction = Record<string, unknown> & {
  amount_cents: number;
  currency: string;
  order: { id: number };
  source_data: Record<string, unknown>;
};

/** Paymob signs exactly these values, in exactly this order. */
export function isSigned(t: Transaction, received: string) {
  const { hmac } = env();
  if (!hmac) return false;
  const signed = [
    t.amount_cents, t.created_at, t.currency, t.error_occured, t.has_parent_transaction, t.id, t.integration_id, t.is_3d_secure, t.is_auth,
    t.is_capture, t.is_refunded, t.is_standalone_payment, t.is_voided, t.order?.id, t.owner, t.pending,
    t.source_data?.pan, t.source_data?.sub_type, t.source_data?.type, t.success,
  ].join("");
  const expected = createHmac("sha512", hmac).update(signed).digest();
  const actual = Buffer.from(received, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export const isPaid = (t: Transaction) =>
  t.success === true && t.pending === false && t.is_voided === false && t.is_refunded === false && !(t.is_auth === true && t.is_capture === false);
