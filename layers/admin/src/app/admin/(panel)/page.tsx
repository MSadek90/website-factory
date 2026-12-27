import { redirect } from "next/navigation";
import { adminNav } from "@/lib/admin-nav";
import { requireAdmin } from "@/lib/auth";

export default async function AdminHome() {
  await requireAdmin();
  redirect(adminNav[0].href);
}
