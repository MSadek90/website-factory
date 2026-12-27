"use client";
import { storeUi as s } from "@/lib/store-ui";

export function OrderStatusForm({ status, action }: { status: string; action: (form: FormData) => Promise<void> }) {
  if (status === "cancelled") return <p className="font-semibold">{s.status.cancelled}</p>;
  return (
    <form
      action={action}
      onSubmit={(e) => { if (new FormData(e.currentTarget).get("status") === "cancelled" && !confirm(s.cancelNote)) e.preventDefault(); }}
      className="mt-2 flex flex-wrap gap-3"
    >
      <select name="status" aria-label={s.state} defaultValue={status} className="field max-w-60">
        {Object.entries(s.status).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <button className="btn bg-primary text-on-primary">{s.update}</button>
    </form>
  );
}
