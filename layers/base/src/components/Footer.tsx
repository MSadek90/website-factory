import Link from "next/link";
import type { Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { ContactDetails } from "./ContactDetails";

const names = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };

export function Footer({ site }: { site: Site }) {
  const social = Object.entries(site.social).filter(([, url]) => url);
  const links = site.sections.filter((s) => s.navLabel && !s.hidden);
  return (
    <footer className="p-2 md:p-3">
      <div className="on-color @container overflow-hidden rounded-box bg-footer text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1.4fr] md:py-20">
        <div>
          <p className="max-w-[32ch] text-xl md:text-2xl">{site.description}</p>
        </div>
        <ul className="grid content-start gap-3">
          {links.map((s) => <li key={s.id}><Link href={`/#${s.id}`} className="text-white/85 underline-offset-4 hover:underline">{s.navLabel}</Link></li>)}
        </ul>
        <ContactDetails contact={site.contact} />
      </div>
      {/* The name fills the width whatever its length. */}
      <p aria-hidden className="text-center font-display leading-[1.35] font-bold whitespace-nowrap text-white" style={{ fontSize: `min(${Math.round(140 / Math.max(site.name.length, 5))}cqw, 18rem)` }}>{site.name}</p>
      <div>
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-sm text-white/75">
          <p>© {new Date().getFullYear()} {site.name}. {ui.rights}</p>
          <ul className="flex flex-wrap gap-5">
            {social.map(([key, url]) => (
              <li key={key}><a href={url} rel="noopener" target="_blank" className="hover:underline">{names[key as keyof typeof names]}</a></li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </footer>
  );
}
