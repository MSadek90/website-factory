import "server-only";
import { headers } from "next/headers";
import { db } from "./db";

/** The last address is the one our own proxy added; earlier ones can be faked by the visitor. */
export async function clientIp() {
  return (await headers()).get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}

/** Counts a hit and says whether it is still within the limit. */
export async function withinLimit(key: string, max: number, minutes: number) {
  const size = minutes * 60_000;
  const window = new Date(Math.floor(Date.now() / size) * size);
  const [{ hits }] = await db()`
    insert into rate_limits (key, window_start) values (${key}, ${window})
    on conflict (key, window_start) do update set hits = rate_limits.hits + 1 returning hits`;
  if (hits === 1) await db()`delete from rate_limits where window_start < now() - interval '1 day'`;
  return hits <= max;
}
