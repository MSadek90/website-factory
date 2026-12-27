"use client";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { ui } from "@/lib/ui";

export function CartLink() {
  const count = (useCart() ?? []).reduce((sum, l) => sum + l.quantity, 0);
  return (
    <Link href="/cart" aria-label={count ? `${ui.cart} (${count})` : ui.cart} className="relative grid size-11 place-items-center">
      <ShoppingBag aria-hidden />
      {count > 0 && <span className="absolute end-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold text-on-primary">{count}</span>}
    </Link>
  );
}
