import Image from "next/image";
import Link from "next/link";
import type { Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { HeaderExtra } from "./HeaderExtra";
import { MobileMenu } from "./MobileMenu";

export function Header({ site }: { site: Site }) {
  const links = site.sections.filter((s) => s.navLabel && !s.hidden).map((s) => ({ href: `/#${s.id}`, label: s.navLabel }));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="wrap flex min-h-18 items-center gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-display text-xl font-bold">
          {site.logo && <Image src={site.logo} alt="" width={120} height={40} className="h-10 w-auto" />}
          <span className="truncate">{site.name}</span>
        </Link>
        <nav aria-label={ui.menu} className="ms-auto hidden gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 underline-offset-8 hover:underline">{l.label}</Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2 md:ms-0">
          <HeaderExtra />
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
