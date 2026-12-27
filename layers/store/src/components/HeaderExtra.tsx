import Link from "next/link";
import { ui } from "@/lib/ui";
import { CartLink } from "./store/CartLink";

export function HeaderExtra() {
  return (
    <>
      <Link href="/shop" className="px-2 py-2 font-semibold underline-offset-8 hover:underline">{ui.shop}</Link>
      <CartLink />
    </>
  );
}
