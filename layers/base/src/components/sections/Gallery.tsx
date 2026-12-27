import Image from "next/image";
import type { SectionOf } from "@/lib/content-schema";

/** The first picture is large. The last one widens when needed, so a row never ends with a gap. */
export function Gallery({ section: s }: { section: SectionOf<"gallery"> }) {
  const items = s.items.filter((i) => i.image);
  const size = (i: number) => {
    if (i === 0) return items.length < 3 ? "aspect-[4/3] md:col-span-3 md:aspect-[21/9]" : "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto";
    const left = (items.length < 3 ? items.length - 1 : items.length) % 3;
    if (i === items.length - 1 && left) return left === 1 ? "aspect-[4/3] md:col-span-3 md:aspect-[21/9]" : "aspect-[4/3] md:col-span-2 md:aspect-auto";
    return "aspect-[4/3]";
  };
  return (
    <section id={s.id} className="section">
      <div>
        <h2 className="heading reveal wrap">{s.title}</h2>
        <ul className="mt-10 grid gap-2 px-2 md:mt-14 md:grid-cols-3 md:gap-3 md:px-3">
          {items.map((item, i) => (
            <li key={i} className={`reveal group relative overflow-hidden rounded-box ${size(i)}`}>
              <figure>
                <Image src={item.image} alt={item.caption} fill sizes="(min-width: 768px) 66vw, 100vw" className="zoom object-cover" />
                {item.caption && <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-6 pt-16 pb-5 text-lg text-white">{item.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
