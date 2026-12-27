import Image from "next/image";
import type { SectionOf, Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

export function Listings({ section: s, site }: { section: SectionOf<"listings">; site: Site }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap">
        <h2 className="heading">{s.title}</h2>
        <p className="mt-2 max-w-[60ch] text-muted">{s.text}</p>
        <ul className="mt-10 border-t border-line">
          {s.items.map((item, i) => (
            <li key={i} className="grid gap-x-8 gap-y-4 border-b border-line py-7 sm:grid-cols-[14rem_1fr] md:grid-cols-[17rem_1fr_auto] md:items-center">
              {item.image && <Image src={item.image} alt="" width={560} height={380} sizes="(min-width: 640px) 17rem, 100vw" className="aspect-[3/2] w-full rounded-box object-cover" />}
              <div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="text-muted">{item.location}</p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">{item.specs.map((spec, j) => <li key={j}>{spec}</li>)}</ul>
                {item.status && <p className="mt-3 font-semibold text-primary-text">{item.status}</p>}
              </div>
              <div className="sm:col-start-2 md:col-start-auto md:text-end">
                <p className="text-xl font-bold">{item.price}</p>
                <a href={whatsappUrl(site.contact.whatsapp, `${ui.askMessage} ${item.title}`)} className="btn mt-3 bg-primary text-on-primary">
                  {ui.askAbout}<span className="sr-only">: {item.title}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
