"use client";
import { adminUi } from "@/lib/admin-ui";

export function ConfirmButton({ action, children }: { action: () => Promise<void>; children: React.ReactNode }) {
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(adminUi.confirmDelete)) e.preventDefault(); }}>
      <button className="py-2 underline underline-offset-4">{children}</button>
    </form>
  );
}
