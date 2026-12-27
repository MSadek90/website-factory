import Link from "next/link";
import { adminNav } from "@/lib/admin-nav";
import { adminUi } from "@/lib/admin-ui";
import { requireAdmin } from "@/lib/auth";
import { signOut } from "../actions";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[14rem_1fr]">
      <header className="border-line bg-surface p-4 max-md:border-b md:border-e md:p-6">
        <p className="font-display text-xl font-bold">{adminUi.panel}</p>
        <nav className="mt-3 flex flex-wrap gap-x-5 md:mt-6 md:grid">
          {adminNav.map((l) => <Link key={l.href} href={l.href} className="py-2.5 underline-offset-8 hover:underline">{l.label}</Link>)}
          <a href="/" target="_blank" className="py-2.5 underline-offset-8 hover:underline">{adminUi.viewSite}</a>
          <form action={signOut}><button className="py-2.5 underline-offset-8 hover:underline">{adminUi.signOut}</button></form>
        </nav>
      </header>
      <main className="min-w-0 p-5 pb-28 md:p-10 md:pb-28">{children}</main>
    </div>
  );
}
