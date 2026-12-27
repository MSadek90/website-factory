import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getExtraRoutes } from "@/lib/extra-routes";
import { siteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  return ["/", ...(await getExtraRoutes())].map((path) => ({ url: `${siteUrl}${path}` }));
}
