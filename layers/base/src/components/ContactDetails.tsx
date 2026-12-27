import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";

const link = "underline-offset-4 hover:underline";

/** Phone, email, address and opening hours, leaving out whatever is empty. */
export function ContactDetails({ contact: c }: { contact: Site["contact"] }) {
  return (
    <dl className="grid gap-5 [&>div]:grid [&>div]:grid-cols-[1.5rem_1fr] [&>div]:gap-x-3 [&_dd]:col-start-2 [&_svg]:mt-1 [&_svg]:size-5">
      {c.phone && <div><dt><Phone aria-hidden /><span className="sr-only">{ui.phone}</span></dt><dd><a dir="ltr" href={`tel:${c.phone.replace(/\s/g, "")}`} className={link}>{c.phone}</a></dd></div>}
      {c.email && <div><dt><Mail aria-hidden /><span className="sr-only">{ui.email}</span></dt><dd><a href={`mailto:${c.email}`} className={link}>{c.email}</a></dd></div>}
      {c.address && <div><dt><MapPin aria-hidden /><span className="sr-only">{ui.address}</span></dt><dd>{c.address} {c.mapUrl && <a href={c.mapUrl} target="_blank" rel="noopener" className="underline underline-offset-4">{ui.openMap}</a>}</dd></div>}
      {c.hours.length > 0 && <div><dt><Clock aria-hidden /><span className="sr-only">{ui.hours}</span></dt>{c.hours.map((h, i) => <dd key={i}>{h.days}: {h.time}</dd>)}</div>}
    </dl>
  );
}
