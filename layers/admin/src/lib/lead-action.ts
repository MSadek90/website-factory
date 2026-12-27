"use server";
import { z } from "zod";
import { db } from "./db";
import { clientIp, withinLimit } from "./rate-limit";

const leadSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(6).max(30),
  message: z.string().trim().max(1500),
});

export type LeadState = "idle" | "sent" | "failed";

export async function submitLead(_previous: LeadState, form: FormData): Promise<LeadState> {
  if (form.get("website")) return "sent"; // hidden field: only bots fill it in
  const lead = leadSchema.safeParse(Object.fromEntries(form));
  if (!lead.success || !(await withinLimit(`lead:${await clientIp()}`, 10, 10))) return "failed";
  await db()`insert into leads ${db()(lead.data)}`;
  return "sent";
}
