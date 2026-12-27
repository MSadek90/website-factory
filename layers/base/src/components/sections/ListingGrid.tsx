"use client";
import Image from "next/image";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { SectionOf } from "@/lib/content-schema";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

/** The filter appears once the units have more than one kind. */
export function ListingGrid({ items, whatsapp }: { items: SectionOf<"listings">["items"]; whatsapp: string }) {
  const [kind, setKind] = useState("");
  const kinds = [...new Set(items.map((i) => i.kind).filter(Boolean))];
  const shown = kind ? items.filter((i) => i.kind === kind) : items;
  // The first unit is wide, and so is the last when it would stand alone.
  const wide = (i: number) => i === 0 || (i === shown.length - 1 && shown.length % 2 === 0);
  return (
    <>
      {kinds.length > 1 && (
        <div className="wrap mt-8 flex flex-wrap gap-2">
          {["", ...kinds].map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)} className="chip">{k || ui.all}</button>)}
        </div>
      )}
      <ul className="mt-8 grid gap-2 px-2 md:grid-cols-2 md:gap-3 md:px-3">
        {shown.map((item, i) => (
          <li key={`${item.title}-${i}`} className={`reveal on-color group relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-box bg-footer text-white ${wide(i) ? "md:col-span-2 md:min-h-[44rem]" : "md:min-h-[38rem]"}`}>
            {item.image && <Image src={item.image} alt="" fill sizes={wide(i) ? "100vw" : "(min-width: 768px) 50vw, 100vw"} className="zoom -z-10 object-cover" />}
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
            {item.status && <p className="glass absolute start-4 top-4 rounded-full px-4 py-1.5 md:start-6 md:top-6">{item.status}</p>}
            <div className="flex flex-wrap items-end justify-between gap-5 p-5 md:p-8">
              <div>
                <h3 className={`font-medium ${wide(i) ? "text-[clamp(2rem,4.6vw,4.25rem)]" : "text-[clamp(2rem,2.8vw,2.75rem)]"}`}>{item.title}</h3>
                <p className="text-lg text-white/85">{item.location}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{item.specs.map((spec, j) => <li key={j} className="glass rounded-full px-4 py-1.5">{spec}</li>)}</ul>
              </div>
              <div className="flex items-center gap-4 max-sm:w-full max-sm:justify-between">
                <p className="text-2xl font-semibold">{item.price}</p>
                <a href={whatsappUrl(whatsapp, `${ui.askMessage} ${item.title}`)} aria-label={`${ui.askAbout}: ${item.title}`} title={ui.askAbout} className="grid size-16 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-transform hover:scale-110"><WhatsAppIcon className="size-7" /></a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
