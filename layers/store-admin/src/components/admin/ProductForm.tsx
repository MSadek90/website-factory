"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteProduct, saveProduct } from "@/app/admin/store-actions";
import { adminUi } from "@/lib/admin-ui";
import type { ProductInput } from "@/lib/product-types";
import { storeUi as s } from "@/lib/store-ui";
import { move, MoveButtons } from "./Field";
import { ImageField } from "./ImageField";

const numberOrNull = (text: string) => (text.trim() === "" ? null : Number(text));

export function ProductForm({ currentSlug, initial }: { currentSlug: string | null; initial: ProductInput }) {
  const router = useRouter();
  const [product, setProduct] = useState(initial);
  // Kept as typed text: splitting on commas while typing would swallow them.
  const [options, setOptions] = useState(initial.options.map((o) => ({ name: o.name, values: o.values.join("، ") })));
  const [status, setStatus] = useState({ busy: false, message: "" });
  const set = (changes: Partial<ProductInput>) => setProduct((p) => ({ ...p, ...changes }));

  async function run(task: () => Promise<{ error: string | null } | void>) {
    setStatus({ busy: true, message: "" });
    try {
      const result = await task();
      if (!result?.error) return router.push("/admin/products");
      setStatus({ busy: false, message: result.error });
    } catch {
      setStatus({ busy: false, message: adminUi.saveFailed });
    }
  }

  function save() {
    if (product.slug === "new") return setStatus({ busy: false, message: s.slugTaken });
    const cleaned = options.filter((o) => o.name.trim()).map((o) => ({ name: o.name, values: [...new Set(o.values.split(/[,،]/).map((v) => v.trim()).filter(Boolean))] }));
    void run(() => saveProduct(currentSlug, { ...product, options: cleaned }, product.stock !== initial.stock));
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }} className="grid max-w-2xl gap-5">
      <h1 className="text-3xl">{currentSlug ? initial.name : s.newProduct}</h1>
      <label className="grid gap-1.5">{s.name}<input required value={product.name} onChange={(e) => set({ name: e.target.value })} className="field" /></label>
      <label className="grid gap-1.5">{s.slug}<input required dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" value={product.slug} onChange={(e) => set({ slug: e.target.value })} className="field" /></label>
      <label className="grid gap-1.5">{s.description}<textarea rows={4} value={product.description} onChange={(e) => set({ description: e.target.value })} className="field" /></label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1.5">{s.price}<input required type="number" min={0} step="0.01" dir="ltr" value={Number.isNaN(product.price) ? "" : product.price} onChange={(e) => set({ price: e.target.valueAsNumber })} className="field" /></label>
        <label className="grid gap-1.5">{s.compareAt}<input type="number" min={0} step="0.01" dir="ltr" value={product.compareAt ?? ""} onChange={(e) => set({ compareAt: numberOrNull(e.target.value) })} className="field" /></label>
        <label className="grid gap-1.5">{s.category}<input value={product.category} onChange={(e) => set({ category: e.target.value })} className="field" /></label>
        <label className="grid gap-1.5">{s.stock}<input type="number" min={0} step={1} dir="ltr" value={product.stock ?? ""} onChange={(e) => set({ stock: numberOrNull(e.target.value) })} className="field" /></label>
      </div>
      <fieldset className="grid gap-4">
        <legend className="mb-2 font-bold">{s.images}</legend>
        {product.images.map((src, i) => (
          <div key={src} className="flex flex-wrap items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-24 w-20 rounded-box object-cover" />
            <MoveButtons index={i} length={product.images.length} onMove={(to) => set({ images: move(product.images, i, to) })} />
            <button type="button" className="underline underline-offset-4" onClick={() => set({ images: product.images.filter((x) => x !== src) })}>{adminUi.removeImage}</button>
          </div>
        ))}
        {product.images.length < 10 && <ImageField label="" value="" onChange={(url) => url && setProduct((p) => ({ ...p, images: [...p.images, url] }))} />}
      </fieldset>
      <fieldset className="grid gap-4">
        <legend className="mb-2 font-bold">{s.options}</legend>
        {options.map((o, i) => (
          <div key={i} className="grid items-end gap-3 sm:grid-cols-[1fr_2fr_auto]">
            <label className="grid gap-1.5">{s.optionName}<input value={o.name} onChange={(e) => setOptions(options.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} className="field" /></label>
            <label className="grid gap-1.5">{s.optionValues}<input value={o.values} onChange={(e) => setOptions(options.map((x, j) => (j === i ? { ...x, values: e.target.value } : x)))} className="field" /></label>
            <button type="button" className="min-h-11 underline underline-offset-4" onClick={() => setOptions(options.filter((_, j) => j !== i))}>{adminUi.remove}</button>
          </div>
        ))}
        {options.length < 4 && <button type="button" className="btn justify-self-start border border-current" onClick={() => setOptions([...options, { name: "", values: "" }])}>{adminUi.add}</button>}
      </fieldset>
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={product.active} onChange={(e) => set({ active: e.target.checked })} className="h-5 w-5 accent-primary" />{s.active}</label>
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={product.featured} onChange={(e) => set({ featured: e.target.checked })} className="h-5 w-5 accent-primary" />{s.featured}</label>
      {status.message && <p role="alert" className="font-semibold">{status.message}</p>}
      <div className="flex flex-wrap gap-5">
        <button disabled={status.busy} className="btn bg-primary text-on-primary">{status.busy ? adminUi.saving : s.save}</button>
        {currentSlug && <button type="button" disabled={status.busy} className="underline underline-offset-4" onClick={() => confirm(adminUi.confirmDelete) && void run(() => deleteProduct(currentSlug))}>{adminUi.delete}</button>}
      </div>
    </form>
  );
}
