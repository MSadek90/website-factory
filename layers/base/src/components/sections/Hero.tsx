import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { Action } from "@/components/Action";
import { Words } from "@/components/Words";
import type { SectionOf, Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";

type Props = { section: SectionOf<"hero">; site: Site };

export function Hero(props: Props) {
  const Variant = { panorama: Panorama, shelf: Shelf, block: Block, split: Split }[props.section.variant];
  return <Variant {...props} />;
}

// The floating header sits on top of the first section.
const underHeader = "-mt-19 md:-mt-21";
const frame = "on-color relative isolate flex min-h-[calc(100svh-1rem)] flex-col justify-end overflow-hidden rounded-box bg-primary md:min-h-[calc(100svh-1.5rem)]";

/** A photo behind white text. The shade keeps the text readable on any photo the client uploads. */
function Backdrop({ section: s, shade }: { section: Props["section"]; shade: string }) {
  if (!s.image) return null;
  return (
    <>
      <Image src={s.image} alt={s.imageAlt} fill priority sizes="100vw" className="drift -z-10 object-cover" />
      <div className={`absolute inset-0 -z-10 ${shade}`} />
    </>
  );
}

/** One photo fills the screen, with the first unit floating on it. Made for places: buildings, resorts, showrooms. */
function Panorama({ section: s, site }: Props) {
  const listings = site.sections.find((x) => x.type === "listings" && !x.hidden) as SectionOf<"listings"> | undefined;
  const unit = listings?.items[0];
  return (
    <section id={s.id} className={`p-2 md:p-3 ${underHeader}`}>
      <div className={`${frame} ${s.image ? "text-white" : "text-on-primary"}`}>
        <Backdrop section={s} shade="bg-linear-to-t from-black/85 via-black/25 to-black/15" />
        <div className="p-5 pt-32 md:p-12">
          <h1 className="max-w-[11em] text-[clamp(3.1rem,8.6vw,8.5rem)] leading-[1.12]"><Words>{s.title}</Words></h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-8 md:mt-8">
            <div>
              <p className="max-w-[46ch] text-lg text-white/90 md:text-xl">{s.text}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <Action button={s.primary} site={site} className="bg-accent text-on-accent" />
                <Action button={s.secondary} site={site} className="glass" />
              </div>
            </div>
            {listings && unit && (
              <a href={`#${listings.id}`} className="glass group flex items-center gap-4 rounded-3xl p-2.5 pe-5 max-md:hidden">
                {unit.image && <Image src={unit.image} alt="" width={200} height={200} className="size-24 rounded-2xl object-cover" />}
                <span><span className="block text-white/80">{unit.title}</span><span className="block text-xl font-semibold">{unit.price}</span></span>
                <ArrowRight aria-hidden className="ms-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A headline the width of the page, then the goods in a frame that opens as you scroll. Made for shops. */
function Shelf({ section: s, site }: Props) {
  return (
    <section id={s.id} className={`overflow-clip bg-surface pt-32 pb-2 md:pt-36 md:pb-3 ${underHeader}`}>
      <div className="wrap">
        <h1 className="text-[clamp(3.25rem,10.5vw,10.5rem)] leading-[1.15]"><Words>{s.title}</Words></h1>
        <div className="mt-6 mb-10 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-[40ch] text-lg text-muted md:text-xl">{s.text}</p>
          <div className="flex flex-wrap gap-2.5">
            <Action button={s.primary} site={site} className="bg-primary text-on-primary" />
            <Action button={s.secondary} site={site} className="bg-background" />
          </div>
        </div>
      </div>
      {s.image && (
        <div className="expand mx-2 aspect-[4/5] overflow-hidden rounded-box md:mx-3 md:aspect-[2/1]">
          <Image src={s.image} alt={s.imageAlt} width={2000} height={1333} priority sizes="100vw" className="h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}

/** The largest type of all over a close-up photo, then a moving line of dishes. Made for food and events. */
function Block({ section: s, site }: Props) {
  const dishes = site.sections.flatMap((x) => (x.type === "menu" && !x.hidden ? x.groups.flatMap((g) => g.items.map((i) => i.name)) : []));
  return (
    <section id={s.id} className={`p-2 md:p-3 ${underHeader}`}>
      <div className={`${frame} ${s.image ? "text-white" : "text-on-primary"}`}>
        <Backdrop section={s} shade="bg-linear-to-t from-black/90 via-black/30 to-black/20" />
        <div className="p-5 pt-32 md:p-12">
          <h1 className="text-[clamp(4.5rem,16vw,16rem)] leading-[1.35]"><Words>{s.title}</Words></h1>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-[40ch] text-lg text-white/90 md:text-2xl">{s.text}</p>
            <div className="flex flex-wrap gap-2.5">
              <Action button={s.primary} site={site} className="bg-accent text-on-accent" />
              <Action button={s.secondary} site={site} className="glass" />
            </div>
          </div>
        </div>
      </div>
      {dishes.length > 2 && (
        <div aria-hidden className="mt-2 flex overflow-hidden rounded-full bg-primary py-3 text-on-primary md:mt-3 md:py-5">
          {[0, 1].map((copy) => (
            <p key={copy} className="ticker flex shrink-0 font-display text-2xl font-bold md:text-4xl">
              {[...dishes, ...dishes].map((d, i) => <span key={i} className="flex items-center whitespace-nowrap"><span className="px-6 md:px-9">{d}</span><span className="size-2.5 rounded-full bg-current" /></span>)}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}

/** Tiles: headline, photo, opening hours and phone, all on the first screen. Made for clinics and offices. */
function Split({ section: s, site }: Props) {
  const { hours, phone } = site.contact;
  const tile = "rounded-box p-6 md:p-9";
  return (
    <section id={s.id} className={`grid gap-2 p-2 md:min-h-svh md:grid-cols-12 md:grid-rows-[1fr_auto] md:gap-3 md:p-3 ${underHeader}`}>
      <div className={`${tile} on-color flex flex-col justify-end bg-primary pt-32 text-on-primary md:col-span-7 md:p-12 md:pt-32`}>
        <h1 className="text-[clamp(3rem,5.4vw,5.5rem)] leading-[1.2]"><Words>{s.title}</Words></h1>
        <p className="mt-5 max-w-[42ch] text-lg opacity-90 md:text-xl">{s.text}</p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Action button={s.primary} site={site} className="bg-accent text-on-accent" />
          <Action button={s.secondary} site={site} className="glass" />
        </div>
      </div>
      <div className="relative min-h-80 overflow-hidden rounded-box bg-surface md:col-span-5">
        {s.image && <Image src={s.image} alt={s.imageAlt} fill priority sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />}
      </div>
      <div className={`${tile} bg-accent text-on-accent md:col-span-7`}>
        <h2 className="text-lg">{ui.hours}</h2>
        <dl className="mt-3 flex flex-wrap gap-x-14 gap-y-3">
          {hours.map((h, i) => <div key={i}><dt>{h.days}</dt><dd className="font-display text-2xl font-semibold md:text-3xl">{h.time}</dd></div>)}
        </dl>
      </div>
      {phone && (
        <a href={`tel:${phone.replace(/\s/g, "")}`} className={`${tile} group flex items-center justify-between gap-4 bg-surface md:col-span-5`}>
          <span><span className="block">{ui.call}</span><span dir="ltr" className="block font-display text-2xl font-semibold md:text-3xl">{phone}</span></span>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-on-primary transition-transform group-hover:scale-110"><Phone aria-hidden /></span>
        </a>
      )}
    </section>
  );
}
