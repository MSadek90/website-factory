import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "./db";

const COOKIE = "admin_session";
const DAYS = 14;
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function startSession(adminId: number) {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + DAYS * 86_400_000);
  await db()`delete from sessions where expires_at < now()`;
  await db()`insert into sessions (token_hash, admin_id, expires_at) values (${hashToken(token)}, ${adminId}, ${expires})`;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db()`delete from sessions where token_hash = ${hashToken(token)}`;
  jar.delete(COOKIE);
}

export const currentAdmin = cache(async (): Promise<{ id: number; email: string } | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [admin] = await db()<{ id: number; email: string }[]>`
    select a.id, a.email from sessions s join admins a on a.id = s.admin_id
    where s.token_hash = ${hashToken(token)} and s.expires_at > now()`;
  return admin ?? null;
});

/** Every admin page and every admin action must call this itself: a layout does not protect them. */
export async function requireAdmin() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
