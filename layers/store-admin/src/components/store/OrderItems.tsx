import { formatMoney } from "@/lib/money";
import type { OrderItem } from "@/lib/orders";

export function OrderItems({ items }: { items: OrderItem[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((i, index) => (
        <li key={index} className="flex justify-between gap-4">
          <span>{i.quantity} × {i.name} <span className="text-muted">{Object.values(i.options).join("، ")}</span></span>
          <span className="shrink-0">{formatMoney(i.price * i.quantity)}</span>
        </li>
      ))}
    </ul>
  );
}
