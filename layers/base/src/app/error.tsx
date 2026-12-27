"use client";
import { ui } from "@/lib/ui";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="wrap grid min-h-[70vh] content-center justify-items-start gap-4">
      <h1 className="heading">{ui.errorTitle}</h1>
      <p className="text-muted">{ui.errorText}</p>
      <button onClick={reset} className="btn bg-primary text-on-primary">{ui.retry}</button>
    </main>
  );
}
