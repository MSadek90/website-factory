import Link from "next/link";
import type { CartItem } from "@/lib/cart";
import { ui } from "@/lib/ui";

export function CartAction(_props: { items: CartItem[]; total: number; whatsapp: string }) {
  return <Link href="/checkout" className="btn w-full bg-primary text-on-primary">{ui.checkout}</Link>;
}
