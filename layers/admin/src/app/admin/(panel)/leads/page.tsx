import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Pager, pageFrom, PAGE_SIZE } from "@/components/admin/Pager";
import { adminUi, formatDate } from "@/lib/admin-ui";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteLead, setLeadHandled } from "../../actions";

type Lead = { id: number; name: string; phone: string; message: string; handled: boolean; created_at: Date };

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requireAdmin();
  const page = pageFrom((await searchParams).page);
  const rows = await db()<Lead[]>`select * from leads order by created_at desc, id desc limit ${PAGE_SIZE + 1} offset ${(page - 1) * PAGE_SIZE}`;
  return (
    <>
      <h1 className="text-3xl">{adminUi.leads}</h1>
      {!rows.length && <p className="mt-6 text-muted">{adminUi.noLeads}</p>}
      <ul className="mt-6 max-w-3xl">
        {rows.slice(0, PAGE_SIZE).map((lead) => (
          <li key={lead.id} className="border-b border-line py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <p className="text-lg font-bold">{lead.name} {lead.handled && <span className="text-base font-normal text-muted">({adminUi.handled})</span>}</p>
              <time className="text-muted">{formatDate(lead.created_at)}</time>
            </div>
            <a href={`tel:${lead.phone}`} dir="ltr" className="underline underline-offset-4">{lead.phone}</a>
            <p className="mt-2 whitespace-pre-line">{lead.message}</p>
            <div className="mt-2 flex gap-5">
              <form action={setLeadHandled.bind(null, lead.id, !lead.handled)}><button className="py-2 font-semibold underline underline-offset-4">{lead.handled ? adminUi.markOpen : adminUi.markHandled}</button></form>
              <ConfirmButton action={deleteLead.bind(null, lead.id)}>{adminUi.delete}</ConfirmButton>
            </div>
          </li>
        ))}
      </ul>
      <Pager page={page} more={rows.length > PAGE_SIZE} />
    </>
  );
}
