import Image from "next/image";
import type { SectionOf } from "@/lib/content-schema";

export function About({ section: s }: { section: SectionOf<"about"> }) {
  return (
    <section id={s.id} className="section">
      <div className="wrap grid gap-x-16 gap-y-8 md:grid-cols-[1.3fr_1fr]">
        <h2 className="heading reveal">{s.title}</h2>
        <div>
          <p className="text-xl whitespace-pre-line md:text-2xl">{s.text}</p>
          <ul className="mt-8 flex flex-wrap gap-2">{s.points.map((p, i) => <li key={i} className="rounded-3xl bg-surface px-5 py-2.5">{p}</li>)}</ul>
        </div>
      </div>
      {s.image && (
        <div className="expand mx-2 mt-14 aspect-[4/5] overflow-hidden rounded-box md:mx-3 md:mt-20 md:aspect-[21/10]">
          <Image src={s.image} alt={s.imageAlt} width={1600} height={1200} sizes="100vw" className="pan h-full w-full object-cover" />
        </div>
      )}
    </section>
  );
}
