import { Plus } from "lucide-react";
import type { SectionOf } from "@/lib/content-schema";

export function Faq({ section: s }: { section: SectionOf<"faq"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="heading reveal">{s.title}</h2>
        <div className="grid content-start gap-2">
          {s.items.map((item, i) => (
            <details key={i} name={s.id} className="group rounded-[min(var(--box-radius),1.75rem)] bg-surface">
              <summary className="flex list-none items-center justify-between gap-4 p-3 ps-6 text-xl font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-background transition-transform duration-300 group-open:rotate-45"><Plus aria-hidden /></span>
              </summary>
              <p className="max-w-[60ch] px-6 pt-1 pb-6 text-lg whitespace-pre-line text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
