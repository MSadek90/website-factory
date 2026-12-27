import type { SectionOf } from "@/lib/content-schema";

export function Menu({ section: s }: { section: SectionOf<"menu"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap">
        <h2 className="heading">{s.title}</h2>
        <p className="mt-2 max-w-[60ch] text-muted">{s.text}</p>
        <div className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {s.groups.map((group, i) => (
            <div key={i}>
              <h3 className="border-b-2 border-primary pb-2 text-2xl font-bold text-primary-text">{group.title}</h3>
              <ul>
                {group.items.map((item, j) => (
                  <li key={j} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                    <div>
                      <p className="text-lg font-semibold">{item.name}</p>
                      <p className="text-muted">{item.text}</p>
                    </div>
                    <p className="shrink-0 text-lg font-bold">{item.price}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
