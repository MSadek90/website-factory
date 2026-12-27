import { currentAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const MAX_BYTES = 4 * 1024 * 1024;

/** Reads the type from the bytes: the name and header are whatever the sender says. SVG is refused because it can carry scripts. */
function imageType(b: Buffer) {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function POST(request: Request) {
  if (!(await currentAdmin())) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) return Response.json({ error: "too large" }, { status: 413 });
  const data = Buffer.from(await request.arrayBuffer());
  if (data.length > MAX_BYTES) return Response.json({ error: "too large" }, { status: 413 });
  const mime = imageType(data);
  if (!mime) return Response.json({ error: "not an image" }, { status: 415 });
  const [{ id }] = await db()`insert into media (mime, data) values (${mime}, ${data}) returning id`;
  return Response.json({ url: `/api/media/${id}` });
}
