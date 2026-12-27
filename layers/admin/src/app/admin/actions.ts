"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminUi, fieldLabel } from "@/lib/admin-ui";
import { endSession, requireAdmin, startSession } from "@/lib/auth";
import { siteSchema } from "@/lib/content-schema";
import { db } from "@/lib/db";
import { hashPassword, MIN_PASSWORD, verifyPassword } from "@/lib/password.mjs";
import { clientIp, withinLimit } from "@/lib/rate-limit";

export async function signIn(_previous: string, form: FormData): Promise<string> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const allowed = (await withinLimit(`login:${await clientIp()}`, 10, 15)) && (await withinLimit(`login:${email.slice(0, 200)}`, 30, 15));
  if (!allowed) return adminUi.tooMany;
  const [admin] = await db()<{ id: number; password_hash: string }[]>`select id, password_hash from admins where email = ${email}`;
  // An unknown email costs the same time as a wrong password, so neither can be told apart.
  const valid = admin ? await verifyPassword(password, admin.password_hash) : (await hashPassword(password), false);
  if (!valid) return adminUi.wrongLogin;
  await startSession(admin.id);
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

export async function changePassword(_previous: string, form: FormData): Promise<string> {
  const { id } = await requireAdmin();
  const next = String(form.get("next") ?? "");
  if (next.length < MIN_PASSWORD) return adminUi.passwordShort;
  if (!(await withinLimit(`password:${id}`, 10, 15))) return adminUi.tooMany;
  const [admin] = await db()<{ password_hash: string }[]>`select password_hash from admins where id = ${id}`;
  if (!(await verifyPassword(String(form.get("current") ?? ""), admin.password_hash))) return adminUi.wrongLogin;
  await db()`update admins set password_hash = ${await hashPassword(next)} where id = ${id}`;
  await db()`delete from sessions where admin_id = ${id}`; // signs out every other device
  await startSession(id);
  return adminUi.passwordChanged;
}

export async function saveSite(data: unknown): Promise<{ error: string | null }> {
  await requireAdmin();
  const site = siteSchema.safeParse(data);
  if (!site.success) {
    const { path, message } = site.error.issues[0];
    const where = path.map((p) => (typeof p === "number" ? `#${p + 1}` : fieldLabel(String(p)))).join(" > ");
    return { error: `${adminUi.fix}: ${where}. ${message}` };
  }
  await db()`update site_content set data = ${db().json(site.data)}, updated_at = now() where id = 1`;
  revalidatePath("/", "layout");
  return { error: null };
}

export async function setLeadHandled(id: number, handled: boolean) {
  await requireAdmin();
  await db()`update leads set handled = ${handled} where id = ${id}`;
  revalidatePath("/admin/leads");
}

export async function deleteLead(id: number) {
  await requireAdmin();
  await db()`delete from leads where id = ${id}`;
  revalidatePath("/admin/leads");
}
