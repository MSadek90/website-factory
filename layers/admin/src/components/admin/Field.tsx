"use client";
import { adminUi, fieldLabel, heroVariants } from "@/lib/admin-ui";
import { blankItems } from "@/lib/blanks";
import { ImageField } from "./ImageField";

type Props = { name: string; value: unknown; onChange: (value: unknown) => void; scope: string };

const LONG = new Set(["text", "description", "answer", "quote"]);
const IMAGES = new Set(["image", "logo"]);
const COLORS = new Set(["background", "surface", "ink", "primary", "accent"]);
const LTR = new Set(["phone", "whatsapp", "email", "mapUrl", "href", "facebook", "instagram", "tiktok"]);

/** Draws the right input for any value in the content, so a new kind of section needs no new form. */
export function Field({ name, value, onChange, scope }: Props) {
  const isObject = typeof value === "object" && value !== null;
  const label = fieldLabel(name === "primary" && isObject ? "primaryButton" : name);

  if (Array.isArray(value)) return <ListField name={name} label={label} value={value} onChange={onChange} scope={scope} />;
  if (isObject) {
    return (
      <fieldset className="grid gap-4 border-s-2 border-line ps-4">
        <legend className="mb-2 font-bold">{label}</legend>
        <ObjectFields value={value as Record<string, unknown>} onChange={onChange} scope={scope} />
      </fieldset>
    );
  }
  if (typeof value === "boolean") {
    return <label className="flex min-h-11 items-center gap-3"><input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-primary" />{label}</label>;
  }
  if (typeof value === "number") {
    return <label className="grid gap-1.5">{label}<input type="number" min={0} step="any" dir="ltr" value={value} onChange={(e) => onChange(e.target.valueAsNumber || 0)} className="field" /></label>;
  }
  const text = String(value ?? "");
  if (IMAGES.has(name)) return <ImageField label={label} value={text} onChange={onChange} />;
  if (name === "variant") {
    return <label className="grid gap-1.5">{label}<select value={text} onChange={(e) => onChange(e.target.value)} className="field">{Object.entries(heroVariants).map(([v, text]) => <option key={v} value={v}>{text}</option>)}</select></label>;
  }
  if (COLORS.has(name)) {
    return <label className="flex items-center gap-3"><input type="color" value={text} onChange={(e) => onChange(e.target.value)} className="h-11 w-16" />{label}</label>;
  }
  if (LONG.has(name)) return <label className="grid gap-1.5">{label}<textarea rows={3} value={text} onChange={(e) => onChange(e.target.value)} className="field" /></label>;
  return <label className="grid gap-1.5">{label}<input value={text} dir={LTR.has(name) ? "ltr" : undefined} onChange={(e) => onChange(e.target.value)} className="field" /></label>;
}

const INTERNAL = new Set(["type", "id", "hidden"]);

export function ObjectFields({ value, onChange, scope }: { value: Record<string, unknown>; onChange: (value: Record<string, unknown>) => void; scope: string }) {
  return Object.entries(value)
    .filter(([key]) => !INTERNAL.has(key))
    .map(([key, child]) => <Field key={key} name={key} value={child} scope={scope} onChange={(next) => onChange({ ...value, [key]: next })} />);
}

export function MoveButtons({ index, length, onMove }: { index: number; length: number; onMove: (to: number) => void }) {
  const button = "min-h-11 underline underline-offset-4 disabled:opacity-40";
  return (
    <>
      <button type="button" className={button} disabled={index === 0} onClick={() => onMove(index - 1)}>{adminUi.up}</button>
      <button type="button" className={button} disabled={index === length - 1} onClick={() => onMove(index + 1)}>{adminUi.down}</button>
    </>
  );
}

export function move<T>(list: T[], from: number, to: number) {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

function ListField({ name, label, value, onChange, scope }: Omit<Props, "value"> & { label: string; value: unknown[] }) {
  const replace = (index: number, next: unknown) => onChange(value.map((v, i) => (i === index ? next : v)));
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-2 font-bold">{label}</legend>
      {value.map((item, i) => (
        <div key={i} className="grid gap-3 rounded-control border border-line p-4">
          {typeof item === "string"
            ? <input value={item} aria-label={`${label} ${i + 1}`} onChange={(e) => replace(i, e.target.value)} className="field" />
            : <ObjectFields value={item as Record<string, unknown>} onChange={(next) => replace(i, next)} scope={scope} />}
          <div className="flex flex-wrap gap-5">
            <MoveButtons index={i} length={value.length} onMove={(to) => onChange(move(value, i, to))} />
            <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="min-h-11 underline underline-offset-4">{adminUi.remove}</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, structuredClone(blankItems[`${scope}.${name}`] ?? "")])} className="btn justify-self-start border border-current">
        {adminUi.add}<span className="sr-only">: {label}</span>
      </button>
    </fieldset>
  );
}
