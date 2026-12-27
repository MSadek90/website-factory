import Link from "next/link";
import { ui } from "@/lib/ui";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-[70vh] content-center justify-items-start gap-4">
      <h1 className="heading">{ui.notFound}</h1>
      <p className="text-muted">{ui.notFoundText}</p>
      <Link href="/" className="btn bg-primary text-on-primary">{ui.goHome}</Link>
    </main>
  );
}
