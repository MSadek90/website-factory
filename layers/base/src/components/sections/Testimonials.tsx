import type { SectionOf } from "@/lib/content-schema";

export function Testimonials({ section: s }: { section: SectionOf<"testimonials"> }) {
  if (!s.items.length) return null;
  return (
    <section id={s.id} className="section bg-surface">
      <div className="wrap">
        <h2 className="heading">{s.title}</h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2">
          {s.items.map((item, i) => (
            <li key={i}>
              <figure className="border-s-4 border-primary ps-5">
                <blockquote className="text-lg">{item.quote}</blockquote>
                <figcaption className="mt-3 font-semibold">{item.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
