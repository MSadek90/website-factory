"use client";
import { useActionState } from "react";
import { submitLead } from "@/lib/lead-action";
import { ui } from "@/lib/ui";
import { whatsappUrl } from "@/lib/whatsapp";

/** Saves the message for the admin panel. */
export function ContactForm({ whatsapp }: { whatsapp: string }) {
  const [state, action, pending] = useActionState(submitLead, "idle");
  if (state === "sent") return <p role="status" className="self-center text-xl font-semibold">{ui.sent}</p>;
  return (
    <form action={action} className="grid gap-4">
      <label className="grid gap-1.5">{ui.yourName}<input name="name" required maxLength={100} autoComplete="name" className="field" /></label>
      <label className="grid gap-1.5">{ui.yourPhone}<input name="phone" required type="tel" minLength={6} maxLength={30} autoComplete="tel" className="field" /></label>
      <label className="grid gap-1.5">{ui.yourMessage}<textarea name="message" rows={4} maxLength={1500} className="field" /></label>
      <div hidden><input name="website" tabIndex={-1} autoComplete="off" aria-label="Leave empty" /></div>
      <button disabled={pending} className="btn bg-primary text-on-primary">{pending ? ui.sending : ui.send}</button>
      {state === "failed" && <p role="alert">{ui.errorTitle}. <a href={whatsappUrl(whatsapp)} className="font-semibold underline">{ui.sendWhatsapp}</a></p>}
    </form>
  );
}
