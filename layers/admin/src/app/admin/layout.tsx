import type { Metadata } from "next";
import { adminUi } from "@/lib/admin-ui";

export const metadata: Metadata = { title: adminUi.panel, robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
