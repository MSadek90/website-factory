"use client";
import type { CartItem } from "@/lib/cart";
import { formatMoney } from "@/lib/money";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

/** Without an admin panel there is nowhere to keep orders, so the cart goes to the owner's WhatsApp. */
export function CartAction({ items, total, whatsapp }: { items: CartItem[]; total: number; whatsapp: string }) {
  const lines = items.map((i) => {
    const options = Object.values(i.options).join("، ");
    return `- ${i.quantity} × ${i.product.name}${options ? ` (${options})` : ""}: ${formatMoney(i.product.price * i.quantity)}`;
  });
  const message = [`${ui.newOrder}:`, ...lines, `${ui.total}: ${formatMoney(total)}`].join("\n");
  return <a href={whatsappUrl(whatsapp, message)} className="btn w-full bg-primary text-on-primary">{ui.orderWhatsapp}</a>;
}
