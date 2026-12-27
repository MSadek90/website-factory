"use client";
import { useActionState } from "react";
import { adminUi } from "@/lib/admin-ui";

type Props = { action: (previous: string, form: FormData) => Promise<string>; submit: string; children: React.ReactNode };

export function FormWithMessage({ action, submit, children }: Props) {
  const [message, run, pending] = useActionState(action, "");
  return (
    <form action={run} className="grid gap-4">
      {children}
      <button disabled={pending} className="btn bg-primary text-on-primary">{pending ? adminUi.saving : submit}</button>
      <p role="status" className="min-h-7">{message}</p>
    </form>
  );
}
