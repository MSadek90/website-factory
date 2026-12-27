"use client";
import { MAX_QUANTITY } from "@/lib/cart";
import { ui } from "@/lib/ui";

export function Quantity({ value, max, onChange, label }: { value: number; max: number | null; onChange: (value: number) => void; label: string }) {
  const limit = Math.min(max ?? MAX_QUANTITY, MAX_QUANTITY);
  const button = "grid h-11 w-11 place-items-center text-xl disabled:opacity-40";
  return (
    <div role="group" aria-label={`${ui.quantity}: ${label}`} className="inline-flex items-center rounded-control border border-line">
      <button type="button" className={button} aria-label={`${ui.quantity} -1`} disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <output className="min-w-8 text-center font-semibold">{value}</output>
      <button type="button" className={button} aria-label={`${ui.quantity} +1`} disabled={value >= limit} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
