"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ui } from "@/lib/ui";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  if (!links.length) return null;
  return (
    <div className="md:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? ui.close : ui.menu} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full bg-ink text-background">
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav id="mobile-menu" aria-label={ui.menu} hidden={!open} className="drop absolute inset-x-0 top-full mt-2 rounded-[2rem] border border-ink/10 bg-background p-3 shadow-2xl">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-display text-3xl leading-normal font-medium active:bg-surface">
            {l.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
