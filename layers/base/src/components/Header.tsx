import Image from "next/image";
import Link from "next/link";
import { config } from "@/config";
import type { Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { HeaderExtra } from "./HeaderExtra";
import { MobileMenu } from "./MobileMenu";

export function Header({ site }: { site: Site }) {
  const links = site.sections.filter((s) => s.navLabel && !s.hidden).map((s) => ({ href: `/#${s.id}`, label: s.navLabel, type: s.type }));
  // Without a shop, getting in touch is the page's main action, so it becomes a button.
  const main = config.store ? undefined : links.find((l) => l.type === "contact");
  return (
    <header className="sticky top-3 z-40 mx-auto mt-3 w-[min(100%-2rem,72rem)] md:top-5 md:mt-5">
      <div className="flex h-16 items-center gap-3 rounded-full border border-ink/10 bg-background/90 ps-6 pe-2.5 text-ink shadow-[0_8px_30px_rgb(0_0_0/0.08)] backdrop-blur-xl">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-display text-xl font-bold">
          {site.logo && <Image src={site.logo} alt="" width={120} height={40} className="h-10 w-auto" />}
          <span className="truncate">{site.name}</span>
        </Link>
        <nav aria-label={ui.menu} className="mx-auto hidden gap-1 md:flex">
          {links.filter((l) => l !== main).map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 transition-colors hover:bg-ink/8">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 max-md:ms-auto">
          <HeaderExtra />
          {main && <Link href={main.href} className="btn min-h-11 bg-primary px-5 text-on-primary max-md:hidden">{main.label}</Link>}
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
