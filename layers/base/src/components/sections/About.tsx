import Image from "next/image";
import type { SectionOf } from "@/lib/content-schema";

export function About({ section: s }: { section: SectionOf<"about"> }) {
  return (
    <section id={s.id} className="section">
      <div className={`wrap grid items-center gap-10 md:gap-16 ${s.image ? "md:grid-cols-2" : ""}`}>
        {s.image && <Image src={s.image} alt={s.imageAlt} width={900} height={700} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[9/7] w-full rounded-box object-cover" />}
        <div>
          <h2 className="heading">{s.title}</h2>
          <p className="mt-4 max-w-[60ch] whitespace-pre-line text-muted">{s.text}</p>
          <ul className="mt-5 list-disc space-y-2 ps-5 marker:text-primary-text">{s.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
