import type { SectionOf } from "@/lib/content-schema";

export function Features({ section: s }: { section: SectionOf<"features"> }) {
  return (
    <section id={s.id} className="section bg-surface">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="heading">{s.title}</h2>
          <p className="mt-3 text-muted">{s.text}</p>
        </div>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {s.items.map((item, i) => (
            <div key={i}>
              <dt className="font-display text-xl font-bold">{item.title}</dt>
              <dd className="mt-1 text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
