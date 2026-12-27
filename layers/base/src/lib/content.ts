import raw from "@content/site.json";
import { siteSchema, type Site } from "./content-schema";

const site = siteSchema.parse(raw);

/** The site's content comes from content/site.json. */
export async function getSite(): Promise<Site> {
  return site;
}
