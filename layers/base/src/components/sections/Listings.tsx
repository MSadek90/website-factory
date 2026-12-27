import type { SectionOf, Site } from "@/lib/content-schema";
import { ListingGrid } from "./ListingGrid";

export function Listings({ section: s, site }: { section: SectionOf<"listings">; site: Site }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 className="heading reveal">{s.title}</h2>
        <p className="max-w-[42ch] text-lg text-muted">{s.text}</p>
      </div>
      <ListingGrid items={s.items} whatsapp={site.contact.whatsapp} />
    </section>
  );
}
