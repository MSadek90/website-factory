import type { SectionOf } from "@/lib/content-schema";

const colours = ["bg-surface text-ink", "bg-accent text-on-accent", "on-color bg-primary text-on-primary"];

/** Each step slides over the one before it. */
export function Steps({ section: s }: { section: SectionOf<"steps"> }) {
  return (
    <section id={s.id} className="section">
      <h2 className="heading reveal wrap">{s.title}</h2>
      <ol className="mt-10 grid gap-2 px-2 md:mt-14 md:gap-3 md:px-3">
        {s.items.map((item, i) => (
          <li key={i} style={{ top: `calc(6.5rem + ${i * 0.9}rem)` }} className={`sticky grid min-h-72 content-between gap-6 rounded-box p-6 md:min-h-80 md:grid-cols-[1fr_2fr] md:p-10 ${colours[i % colours.length]}`}>
            <span className="font-display text-[clamp(4rem,9vw,9rem)] leading-none font-medium">{i + 1}</span>
            <div className="md:self-end">
              <h3 className="text-[clamp(2rem,4.4vw,4rem)] font-medium">{item.title}</h3>
              <p className="mt-1 max-w-[46ch] text-lg md:text-xl">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
