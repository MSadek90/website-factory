import Image from "next/image";
import type { SectionOf } from "@/lib/content-schema";

export function Gallery({ section: s }: { section: SectionOf<"gallery"> }) {
  return (
    <section id={s.id} className="section">
      <h2 className="heading wrap">{s.title}</h2>
      <ul className="mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-4 lg:px-[max(1.25rem,calc((100vw-72rem)/2))]" tabIndex={0} aria-label={s.title}>
        {s.items.filter((i) => i.image).map((item, i) => (
          <li key={i} className="w-[min(80vw,26rem)] shrink-0 snap-center">
            <figure>
              <Image src={item.image} alt={item.caption} width={840} height={630} sizes="26rem" className="aspect-[4/3] w-full rounded-box object-cover" />
              <figcaption className="mt-2 text-muted">{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
