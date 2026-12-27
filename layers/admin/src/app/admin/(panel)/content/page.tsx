import { ContentEditor } from "@/components/admin/ContentEditor";
import { requireAdmin } from "@/lib/auth";
import { getSite } from "@/lib/content";

export default async function ContentPage() {
  await requireAdmin();
  return <ContentEditor initial={await getSite()} />;
}
