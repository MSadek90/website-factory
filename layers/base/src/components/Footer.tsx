import type { Site } from "@/lib/content-schema";
import { ui } from "@/lib/ui";

const names = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };

export function Footer({ site }: { site: Site }) {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-muted">
        <p>© {new Date().getFullYear()} {site.name}. {ui.rights}</p>
        <ul className="flex flex-wrap gap-5">
          {social.map(([key, url]) => (
            <li key={key}><a href={url} rel="noopener" target="_blank" className="hover:underline">{names[key as keyof typeof names]}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
