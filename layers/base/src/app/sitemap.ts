import type { MetadataRoute } from "next";
import { getExtraRoutes } from "@/lib/extra-routes";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return ["/", ...(await getExtraRoutes())].map((path) => ({ url: `${siteUrl}${path}` }));
}
