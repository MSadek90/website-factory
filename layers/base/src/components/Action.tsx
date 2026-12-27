import type { Site } from "@/lib/content-schema";
import { whatsappUrl } from "@/lib/whatsapp";

/** A button from the content file. The href "#whatsapp" opens a chat with the business. */
export function Action({ button, site, className }: { button: { label: string; href: string }; site: Site; className: string }) {
  if (!button.label || !button.href) return null;
  const href = button.href === "#whatsapp" ? whatsappUrl(site.contact.whatsapp) : button.href;
  return <a href={href} className={`btn ${className}`}>{button.label}</a>;
}
