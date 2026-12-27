"use client";
import { useState } from "react";
import { adminUi } from "@/lib/admin-ui";

const MAX_SIDE = 2000;

/** Phone photos are often 8 MB, so shrink them in the browser before uploading. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type: string) => new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.85));
  const webp = await encode("image/webp");
  // Browsers that cannot write WebP return a PNG: fine for a logo, far too big for a photo.
  const blob = webp?.type === "image/webp" || file.type === "image/png" ? webp : await encode("image/jpeg");
  if (!blob) throw new Error("Could not read the image");
  return blob;
}

export function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (url: string) => void }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");

  async function upload(file: File) {
    setState("busy");
    try {
      const response = await fetch("/api/media", { method: "POST", body: await shrink(file) });
      if (!response.ok) throw new Error(`Upload failed: ${response.status}`);
      onChange((await response.json()).url);
      setState("idle");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="grid gap-1.5">
      <span>{label}</span>
      <div className="flex flex-wrap items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {value && <img src={value} alt="" className="h-24 w-32 rounded-box border border-line object-cover" />}
        <label className="btn cursor-pointer border border-current has-focus-visible:outline-3 has-focus-visible:outline-primary-text">
          {state === "busy" ? adminUi.uploading : adminUi.upload}
          <span className="sr-only">: {label}</span>
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={state === "busy"} onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) void upload(file); }} />
        </label>
        {value && <button type="button" onClick={() => onChange("")} className="py-2 underline underline-offset-4">{adminUi.removeImage}</button>}
      </div>
      {state === "failed" && <p role="alert">{adminUi.uploadFailed}</p>}
    </div>
  );
}
