import { Sections } from "@/components/sections";
import { getSite } from "@/lib/content";

export default async function HomePage() {
  return <Sections site={await getSite()} />;
}
