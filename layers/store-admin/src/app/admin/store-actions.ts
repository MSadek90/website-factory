"use server";
import { revalidatePath } from "next/cache";
import { adminUi } from "@/lib/admin-ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { toMinor } from "@/lib/money";
import { cancelOrder } from "@/lib/orders";
import { productInput } from "@/lib/product-types";
import { storeUi } from "@/lib/store-ui";

const labels: Record<string, string> = {
  name: storeUi.name, slug: storeUi.slug, price: storeUi.price, compareAt: storeUi.compareAt, stock: storeUi.stock, options: storeUi.options, images: storeUi.images, category: storeUi.category, description: storeUi.description,
};

/** `currentSlug` is null for a new product. Stock is only written when the owner changed it, so a sale made meanwhile is not undone. */
export async function saveProduct(currentSlug: string | null, data: unknown, stockChanged: boolean): Promise<{ error: string | null }> {
  await requireAdmin();
  const parsed = productInput.safeParse(data);
  if (!parsed.success) {
    const { path, message } = parsed.error.issues[0];
    return { error: `${adminUi.fix}: ${labels[String(path[0])] ?? path[0]}. ${message}` };
  }
  const { price, compareAt, images, options, stock, ...rest } = parsed.data;
  const sql = db();
  const row = { ...rest, price: toMinor(price), compare_at: compareAt === null ? null : toMinor(compareAt), images: sql.json(images), options: sql.json(options) };
  try {
    if (currentSlug === null) await sql`insert into products ${sql({ ...row, stock })}`;
    else await sql`update products set ${stockChanged ? sql({ ...row, stock }) : sql(row)} where slug = ${currentSlug}`;
  } catch (error) {
    if ((error as { code?: string }).code === "23505") return { error: storeUi.slugTaken };
    throw error;
  }
  revalidatePath("/", "layout");
  return { error: null };
}

/** Past orders keep their own copy of the product, so deleting it does not touch them. */
export async function deleteProduct(slug: string) {
  await requireAdmin();
  await db()`delete from products where slug = ${slug}`;
  revalidatePath("/", "layout");
}

const STATUSES = ["new", "confirmed", "shipped", "delivered"];

export async function setOrderStatus(id: number, form: FormData) {
  await requireAdmin();
  const status = String(form.get("status"));
  if (status === "cancelled") await cancelOrder(id);
  // A cancelled order stays cancelled: its items are already back in stock.
  else if (STATUSES.includes(status)) await db()`update orders set status = ${status} where id = ${id} and status <> 'cancelled'`;
  revalidatePath("/admin/orders", "layout");
}

export async function setOrderPaid(id: number, paid: boolean) {
  await requireAdmin();
  await db()`update orders set paid = ${paid} where id = ${id}`;
  revalidatePath("/admin/orders", "layout");
}
