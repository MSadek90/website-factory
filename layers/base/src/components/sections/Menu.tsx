import Image from "next/image";
import type { SectionOf } from "@/lib/content-schema";

/** The photo stays in view while its dishes scroll past. */
export function Menu({ section: s }: { section: SectionOf<"menu"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 className="heading reveal">{s.title}</h2>
        <p className="max-w-[42ch] text-lg text-muted">{s.text}</p>
      </div>
      <div className="mt-10 grid gap-2 px-2 md:mt-14 md:gap-3 md:px-3">
        {s.groups.map((group, i) => (
          <div key={i} className={`grid gap-2 md:gap-3 ${group.image ? "md:grid-cols-2" : ""}`}>
            {group.image && (
              <div className={i % 2 ? "md:order-2" : ""}>
                <Image src={group.image} alt="" width={1100} height={1100} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-box object-cover md:sticky md:top-3 md:aspect-auto md:h-[calc(100svh-1.5rem)]" />
              </div>
            )}
            <div className="flex flex-col justify-between gap-10 rounded-box bg-surface p-6 md:p-10">
              <h3 className="text-[clamp(2.5rem,5vw,5rem)] leading-[1.2] font-bold text-primary-text">{group.title}</h3>
              <ul>
                {group.items.map((item, j) => (
                  <li key={j} className="border-t border-line py-6 first:border-0">
                    <div className="flex items-baseline justify-between gap-6 font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-snug font-bold"><p>{item.name}</p><p className="shrink-0">{item.price}</p></div>
                    <p className="mt-1 text-lg text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
