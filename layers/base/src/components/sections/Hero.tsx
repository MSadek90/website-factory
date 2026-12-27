import Image from "next/image";
import { Action } from "@/components/Action";
import type { SectionOf, Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";

type Props = { section: SectionOf<"hero">; site: Site };

export function Hero(props: Props) {
  const Variant = { panorama: Panorama, shelf: Shelf, block: Block, split: Split }[props.section.variant];
  return <Variant {...props} />;
}

/** Text above a full-width scene. Made for places: buildings, resorts, showrooms. */
function Panorama({ section: s, site }: Props) {
  return (
    <section id={s.id} className="on-color bg-primary text-on-primary">
      <div className="wrap grid gap-x-16 gap-y-6 pt-14 pb-10 md:grid-cols-[1.5fr_1fr] md:items-end md:pt-20">
        <h1 className="text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.2]">{s.title}</h1>
        <div>
          <p className="max-w-[50ch] text-lg">{s.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Action button={s.primary} site={site} className="bg-accent text-on-accent" />
            <Action button={s.secondary} site={site} className="border border-current" />
          </div>
        </div>
      </div>
      {s.image && <Image src={s.image} alt={s.imageAlt} width={1600} height={560} priority sizes="100vw" className="h-[clamp(15rem,38vw,35rem)] w-full object-cover" />}
    </section>
  );
}

/** Goods standing on a shelf line. Made for shops. */
function Shelf({ section: s, site }: Props) {
  return (
    <section id={s.id} className="bg-accent text-on-accent">
      <div className="wrap pt-12 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div className="max-w-2xl">
            <h1 className="text-[clamp(2.25rem,5.5vw,4rem)]">{s.title}</h1>
            <p className="mt-3 max-w-[55ch] text-lg">{s.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Action button={s.primary} site={site} className="bg-primary text-on-primary" />
            <Action button={s.secondary} site={site} className="border border-current" />
          </div>
        </div>
        {s.image && <Image src={s.image} alt={s.imageAlt} width={1200} height={380} priority sizes="(min-width: 1200px) 1152px, 100vw" className="mt-10 h-auto w-full" />}
      </div>
      <div className="h-4 bg-ink" />
    </section>
  );
}

/** Oversized type on solid colour, with the picture running off the edge. Made for food and events. */
function Block({ section: s, site }: Props) {
  return (
    <section id={s.id} className="on-color overflow-hidden bg-primary text-on-primary">
      <div className="wrap grid items-center gap-8 py-14 md:min-h-[38rem] md:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-[clamp(3rem,9vw,6.75rem)] leading-[1.15]">{s.title}</h1>
          <p className="mt-5 max-w-[45ch] text-lg">{s.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Action button={s.primary} site={site} className="bg-accent text-on-accent" />
            <Action button={s.secondary} site={site} className="border border-current" />
          </div>
        </div>
        {s.image && <Image src={s.image} alt={s.imageAlt} width={800} height={800} priority sizes="(min-width: 768px) 50vw, 100vw" className="-me-24 aspect-square w-[calc(100%+6rem)] max-w-none rounded-full object-cover md:-me-48 md:w-[calc(100%+12rem)]" />}
      </div>
    </section>
  );
}

/** The opening hours and phone number sit beside the headline. Made for clinics and offices. */
function Split({ section: s, site }: Props) {
  const { hours, phone, address } = site.contact;
  return (
    <section id={s.id} className="bg-surface">
      <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.35fr_1fr] md:py-24">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">{s.title}</h1>
          <p className="mt-4 max-w-[55ch] text-lg text-muted">{s.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Action button={s.primary} site={site} className="bg-primary text-on-primary" />
            <Action button={s.secondary} site={site} className="border border-current" />
          </div>
        </div>
        <div className="on-color rounded-box bg-primary p-7 text-on-primary">
          <h2 className="text-xl">{ui.hours}</h2>
          <dl className="mt-3">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-current/30 py-3">
                <dt>{h.days}</dt><dd className="font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
          {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} dir="ltr" className="mt-5 inline-block text-2xl font-bold">{phone}</a>}
          <p>{address}</p>
        </div>
      </div>
    </section>
  );
}
