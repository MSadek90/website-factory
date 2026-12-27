import Link from "next/link";
import { adminUi } from "@/lib/admin-ui";

export const PAGE_SIZE = 30;
export const pageFrom = (value: string | undefined) => Math.min(Math.max(1, Math.trunc(Number(value)) || 1), 100_000);

export function Pager({ page, more }: { page: number; more: boolean }) {
  return (
    <div className="mt-6 flex gap-6 font-semibold underline underline-offset-4">
      {page > 1 && <Link href={`?page=${page - 1}`}>{adminUi.newer}</Link>}
      {more && <Link href={`?page=${page + 1}`}>{adminUi.older}</Link>}
    </div>
  );
}
