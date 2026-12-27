import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { SectionOf, Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

export function Contact({ section: s, site }: { section: SectionOf<"contact">; site: Site }) {
  const c = site.contact;
  return (
    <section id={s.id} className="px-2 pt-2 md:px-3 md:pt-3">
      <div className="on-color grid gap-12 rounded-box bg-primary p-6 pt-12 text-on-primary md:grid-cols-[1.2fr_1fr] md:p-12 md:pt-16">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2 className="heading">{s.title}</h2>
            <p className="mt-4 max-w-[40ch] text-lg opacity-90 md:text-xl">{s.text}</p>
          </div>
          <ContactDetails contact={c} />
          {!s.showForm && c.whatsapp && <a href={whatsappUrl(c.whatsapp)} className="btn self-start bg-accent text-on-accent"><WhatsAppIcon />{ui.sendWhatsapp}</a>}
        </div>
        {s.showForm && <div className="rounded-[min(var(--box-radius),1.75rem)] bg-background p-5 text-ink md:p-8"><ContactForm whatsapp={c.whatsapp} /></div>}
      </div>
    </section>
  );
}
