import { formatMoney } from "@/lib/money";
import { ui } from "@/lib/ui";

export function Totals({ subtotal, shipping }: { subtotal: number; shipping: number }) {
  const row = "flex justify-between gap-6 py-1";
  return (
    <dl>
      <div className={row}><dt>{ui.subtotal}</dt><dd>{formatMoney(subtotal)}</dd></div>
      <div className={row}><dt>{ui.shipping}</dt><dd>{shipping ? formatMoney(shipping) : ui.free}</dd></div>
      <div className={`${row} mt-2 border-t border-line pt-3 text-xl font-bold`}><dt>{ui.total}</dt><dd>{formatMoney(subtotal + shipping)}</dd></div>
    </dl>
  );
}
