import { ContactForm } from "@/components/ContactForm";
import type { SectionOf, Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

export function Contact({ section: s, site }: { section: SectionOf<"contact">; site: Site }) {
  const c = site.contact;
  return (
    <section id={s.id} className="section bg-surface">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="heading">{s.title}</h2>
          <p className="mt-3 max-w-[50ch] text-muted">{s.text}</p>
          <dl className="mt-8 grid gap-5 [&_dd]:text-muted [&_dt]:font-bold">
            {c.phone && <div><dt>{ui.phone}</dt><dd><a dir="ltr" href={`tel:${c.phone.replace(/\s/g, "")}`} className="underline underline-offset-4">{c.phone}</a></dd></div>}
            {c.email && <div><dt>{ui.email}</dt><dd><a href={`mailto:${c.email}`} className="underline underline-offset-4">{c.email}</a></dd></div>}
            {c.address && <div><dt>{ui.address}</dt><dd>{c.address} {c.mapUrl && <a href={c.mapUrl} target="_blank" rel="noopener" className="underline underline-offset-4">{ui.openMap}</a>}</dd></div>}
            {c.hours.length > 0 && <div><dt>{ui.hours}</dt>{c.hours.map((h, i) => <dd key={i}>{h.days}: {h.time}</dd>)}</div>}
          </dl>
          {!s.showForm && c.whatsapp && <a href={whatsappUrl(c.whatsapp)} className="btn mt-8 bg-primary text-on-primary">{ui.sendWhatsapp}</a>}
        </div>
        {s.showForm && <ContactForm whatsapp={c.whatsapp} />}
      </div>
    </section>
  );
}
