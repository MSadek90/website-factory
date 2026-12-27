import type { SectionOf } from "@/lib/content-schema";

export function Steps({ section: s }: { section: SectionOf<"steps"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap">
        <h2 className="heading">{s.title}</h2>
        <ol className="mt-10 grid gap-8 md:auto-cols-fr md:grid-flow-col">
          {s.items.map((item, i) => (
            <li key={i} className="border-t-4 border-primary pt-4">
              <span className="font-display text-3xl font-bold text-primary-text">{i + 1}</span>
              <h3 className="mt-1 text-xl font-bold">{item.title}</h3>
              <p className="mt-1 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
