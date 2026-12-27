import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSite } from "@/lib/content";
import { ui } from "@/lib/ui";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <>
      <a href="#main" className="btn sr-only bg-primary text-on-primary focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50">
        {ui.skip}
      </a>
      <Header site={site} />
      <main id="main">{children}</main>
      <Footer site={site} />
    </>
  );
}
