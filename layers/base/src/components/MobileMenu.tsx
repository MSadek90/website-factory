"use client";
import Link from "next/link";
import { useState } from "react";
import { ui } from "@/lib/ui";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  if (!links.length) return null;
  return (
    <div className="md:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="min-h-11 px-2 font-semibold">
        {open ? ui.close : ui.menu}
      </button>
      <nav id="mobile-menu" aria-label={ui.menu} hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-background px-5 py-3">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 last:border-0">
            {l.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
