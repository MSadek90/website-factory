import "server-only";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { config } from "@/config";
import { getSite } from "./content";
import { db, type Tx } from "./db";
import { shippingFor } from "./money";
import { providers } from "./payments";
import { PAYMENT_MINUTES } from "./payments/types";
import type { Product } from "./product-types";

export type Method = (typeof config.payments)[number];
export type OrderItem = { slug: string; name: string; options: Record<string, string>; quantity: number; price: number };
export type OrderStatus = "new" | "confirmed" | "shipped" | "delivered" | "cancelled";
export type Order = {
  id: number;
  token: string;
  status: OrderStatus;
  method: Method;
  paid: boolean;
  payment_ref: string | null;
  payment_url: string | null;
  customer: { name: string; phone: string; email: string; city: string; address: string; notes: string };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
  created_at: Date;
};

export const checkoutInput = z.object({
  key: z.uuid(),
  method: z.string(),
  /** The total the customer saw. If it differs from ours, we ask again instead of charging a surprise. */
  expectedTotal: z.number().int(),
  customer: z.object({
    name: z.string().trim().min(2).max(100),
    phone: z.string().trim().regex(/^[+\d][\d\s-]{6,24}$/),
    email: z.union([z.literal(""), z.email().max(200)]),
    city: z.string().trim().min(2).max(100),
    address: z.string().trim().min(5).max(500),
    notes: z.string().trim().max(1000),
  }),
  lines: z
    .array(z.object({ slug: z.string().max(80), options: z.record(z.string().max(60), z.string().max(60)), quantity: z.number().int().min(1).max(99) }))
    .min(1)
    .max(60),
});
export type CheckoutInput = z.infer<typeof checkoutInput>;

export class CheckoutError extends Error {
  constructor(readonly code: "stock" | "changed" | "price" | "method", readonly detail = "") {
    super(code);
  }
}

export const isCard = (method: Method) => method in providers;

export function availableMethods(): Method[] {
  return config.payments.filter((m) => providers[m]?.ready() ?? true);
}

/** Everything that decides the price is read here from the database, never from the browser. */
export async function createOrder(input: CheckoutInput): Promise<Order> {
  const method = availableMethods().find((m) => m === input.method);
  if (!method) throw new CheckoutError("method");
  const site = await getSite();

  return db().begin(async (tx) => {
    const quantities = new Map<string, number>();
    for (const line of input.lines) quantities.set(line.slug, (quantities.get(line.slug) ?? 0) + line.quantity);

    // The same checkout sent twice (double click, lost connection) must return the first order.
    await tx`select pg_advisory_xact_lock(hashtextextended(${input.key}, 0))`;
    const [existing] = await tx<Order[]>`select * from orders where checkout_key = ${input.key}`;
    if (existing) return existing;

    // Locked in one fixed order, so two checkouts cannot wait on each other forever.
    const products = await tx<Product[]>`
      select slug, name, price, options, stock from products
      where active and slug in ${tx([...quantities.keys()])} order by id for update`;
    const bySlug = new Map(products.map((p) => [p.slug, p]));

    const items: OrderItem[] = input.lines.map((line) => {
      const product = bySlug.get(line.slug);
      if (!product || !product.options.every((o) => o.values.includes(line.options[o.name]))) throw new CheckoutError("changed");
      const options = Object.fromEntries(product.options.map((o) => [o.name, line.options[o.name]]));
      return { slug: product.slug, name: product.name, options, quantity: line.quantity, price: product.price };
    });
    for (const [slug, quantity] of quantities) {
      const product = bySlug.get(slug)!;
      if (product.stock !== null && product.stock < quantity) throw new CheckoutError("stock", product.name);
    }

    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const shipping = shippingFor(subtotal, site.shipping);
    const total = subtotal + shipping;
    if (total !== input.expectedTotal) throw new CheckoutError("price");

    for (const [slug, quantity] of quantities) await tx`update products set stock = stock - ${quantity} where slug = ${slug}`;
    const [order] = await tx<Order[]>`
      insert into orders (token, checkout_key, method, customer, items, subtotal, shipping, total, currency)
      values (${randomBytes(18).toString("base64url")}, ${input.key}, ${method}, ${tx.json(input.customer)}, ${tx.json(items)},
        ${subtotal}, ${shipping}, ${total}, ${config.currency})
      returning *`;
    return order;
  });
}

export async function getOrderByToken(token: string): Promise<Order | undefined> {
  const [order] = await db()<Order[]>`select * from orders where token = ${token}`;
  return order;
}

/** Returns the hosted payment page for a card order, opening it only once per order. */
export async function paymentUrl(order: Order): Promise<string> {
  if (order.payment_url) return order.payment_url;
  const session = await providers[order.method]!.start(order);
  // If two clicks open two pages, the first one saved wins and both tabs get that one.
  await db()`update orders set payment_ref = ${session.ref}, payment_url = ${session.url} where id = ${order.id} and payment_url is null`;
  const [saved] = await db()<{ payment_url: string }[]>`select payment_url from orders where id = ${order.id}`;
  return saved.payment_url;
}

async function restock(tx: Tx, items: OrderItem[]) {
  const sorted = [...items].sort((a, b) => (a.slug < b.slug ? -1 : 1));
  for (const item of sorted) await tx`update products set stock = stock + ${item.quantity} where slug = ${item.slug}`;
}

/** Cancels once: the status check inside the update stops items being returned to stock twice. */
export async function cancelOrder(id: number, { onlyIfUnpaid = false } = {}) {
  await db().begin(async (tx) => {
    const [order] = await tx<Order[]>`
      update orders set status = 'cancelled'
      where id = ${id} and status <> 'cancelled' and (not ${onlyIfUnpaid}::boolean or not paid) returning *`;
    if (order) await restock(tx, order.items);
  });
}

/** Returns the items of abandoned card payments to stock. Runs whenever someone checks out or opens the orders page. */
export async function cancelAbandoned() {
  const cutoff = new Date(Date.now() - (PAYMENT_MINUTES + 30) * 60_000);
  const rows = await db()<{ id: number }[]>`
    select id from orders where not paid and status = 'new' and method in ('paymob', 'stripe') and created_at < ${cutoff} limit 50`;
  for (const { id } of rows) await cancelOrder(id, { onlyIfUnpaid: true });
}

/** Called only from verified webhooks. The amount must match, and repeating it changes nothing. */
export async function recordPayment(payment: { method: Method; ref: string; amount: number; currency: string }) {
  const rows = await db()`
    update orders set paid = true
    where method = ${payment.method} and payment_ref = ${payment.ref}
      and total = ${payment.amount} and currency = ${payment.currency.toUpperCase()} returning id`;
  if (!rows.length) console.error("Payment did not match any order", payment);
}
