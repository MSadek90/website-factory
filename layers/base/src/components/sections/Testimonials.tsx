import type { SectionOf } from "@/lib/content-schema";

export function Testimonials({ section: s }: { section: SectionOf<"testimonials"> }) {
  if (!s.items.length) return null;
  return (
    <section id={s.id} className="section">
      <div className="wrap">
        <h2 className="heading reveal">{s.title}</h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {s.items.map((item, i) => (
            <li key={i}>
              <figure className="reveal flex h-full flex-col justify-between gap-10 rounded-box bg-surface p-6 md:p-9">
                <blockquote className="font-display text-2xl leading-relaxed">{item.quote}</blockquote>
                <figcaption className="font-semibold">{item.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
