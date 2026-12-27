import { ArrowRight } from "lucide-react";
import type { Site } from "@/lib/content-schema";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** A button from the content file. The href "#whatsapp" opens a chat with the business. */
export function Action({ button, site, className }: { button: { label: string; href: string }; site: Site; className: string }) {
  if (!button.label || !button.href) return null;
  const chat = button.href === "#whatsapp";
  return (
    <a href={chat ? whatsappUrl(site.contact.whatsapp) : button.href} className={`btn group/btn ${className}`}>
      {chat && <WhatsAppIcon />}
      {button.label}
      {!chat && <ArrowRight aria-hidden className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1" />}
    </a>
  );
}
