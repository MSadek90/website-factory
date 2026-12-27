import type { SectionOf } from "@/lib/content-schema";

export function Faq({ section: s }: { section: SectionOf<"faq"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap grid gap-8 md:grid-cols-[1fr_2fr]">
        <h2 className="heading">{s.title}</h2>
        <div className="border-t border-line">
          {s.items.map((item, i) => (
            <details key={i} className="group border-b border-line">
              <summary className="flex list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden className="text-2xl leading-none text-primary-text group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[65ch] pb-5 whitespace-pre-line text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
