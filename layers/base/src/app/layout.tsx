import type { Metadata } from "next";
import { config } from "@/config";
import { getSite } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";
import { themeCss } from "@/lib/theme";
import { dir } from "@/lib/ui";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description },
    icons: site.logo ? { icon: site.logo } : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <html lang={config.locale} dir={dir}>
      <head>
        {/* Safe to inline: every value is a validated #rrggbb colour. */}
        <style dangerouslySetInnerHTML={{ __html: themeCss(site) }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
