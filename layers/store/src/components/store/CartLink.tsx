"use client";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { ui } from "@/lib/ui";

export function CartLink() {
  const count = (useCart() ?? []).reduce((sum, l) => sum + l.quantity, 0);
  return (
    <Link href="/cart" className="flex min-h-11 items-center gap-2 px-2 font-semibold underline-offset-8 hover:underline">
      {ui.cart}
      {count > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-primary px-1.5 text-sm text-on-primary">{count}</span>}
    </Link>
  );
}
