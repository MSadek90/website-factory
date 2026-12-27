"use client";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

/** There is no server on this site, so the form opens WhatsApp with the message ready to send. */
export function ContactForm({ whatsapp }: { whatsapp: string }) {
  function send(form: FormData) {
    const lines = [`${ui.yourName}: ${form.get("name")}`, `${ui.yourPhone}: ${form.get("phone")}`, String(form.get("message") ?? "")];
    window.location.href = whatsappUrl(whatsapp, lines.join("\n"));
  }
  return (
    <form action={send} className="grid gap-4">
      <label className="grid gap-1.5">{ui.yourName}<input name="name" required maxLength={100} autoComplete="name" className="field" /></label>
      <label className="grid gap-1.5">{ui.yourPhone}<input name="phone" required type="tel" maxLength={30} autoComplete="tel" className="field" /></label>
      <label className="grid gap-1.5">{ui.yourMessage}<textarea name="message" rows={4} maxLength={1500} className="field" /></label>
      <button className="btn bg-primary text-on-primary">{ui.sendWhatsapp}</button>
    </form>
  );
}
