import type { SectionOf } from "@/lib/content-schema";

export function Features({ section: s }: { section: SectionOf<"features"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <h2 className="heading reveal">{s.title}</h2>
        <p className="max-w-[42ch] text-lg text-muted">{s.text}</p>
      </div>
      <dl className="mt-10 grid gap-2 px-2 sm:grid-cols-2 md:mt-14 md:gap-3 md:px-3 lg:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
        {s.items.map((item, i) => (
          <div key={i} className="reveal flex min-h-56 flex-col justify-between gap-10 rounded-box bg-surface p-6 transition-colors duration-300 hover:bg-accent hover:text-on-accent md:min-h-88 md:p-8">
            <dt className="font-display text-3xl leading-snug font-medium">{item.title}</dt>
            <dd className="text-lg">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
