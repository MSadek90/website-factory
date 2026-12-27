import { config } from "@/config";
import type { Section } from "./content-schema";

const button = { label: "", href: "" };

/** What a new, empty entry looks like, by section type and list name. */
export const blankItems: Record<string, unknown> = {
  "listings.items": { title: "", location: "", kind: "", price: "", specs: [], image: "", status: "" },
  "features.items": { title: "", text: "" },
  "steps.items": { title: "", text: "" },
  "menu.groups": { title: "", image: "", items: [] },
  "menu.items": { name: "", text: "", price: "" },
  "gallery.items": { image: "", caption: "" },
  "testimonials.items": { quote: "", name: "" },
  "faq.items": { question: "", answer: "" },
  "site.hours": { days: "", time: "" },
};

type Without<T> = T extends unknown ? Omit<T, "id" | "navLabel" | "hidden"> : never;
const sections: Without<Section>[] = [
  { type: "hero", variant: "split", title: "", text: "", primary: button, secondary: button, image: "", imageAlt: "" },
  { type: "listings", title: "", text: "", items: [] },
  { type: "features", title: "", text: "", items: [] },
  { type: "steps", title: "", items: [] },
  { type: "menu", title: "", text: "", groups: [] },
  { type: "about", title: "", text: "", points: [], image: "", imageAlt: "" },
  { type: "gallery", title: "", items: [] },
  { type: "testimonials", title: "", items: [] },
  { type: "faq", title: "", items: [] },
  { type: "contact", title: "", text: "", showForm: true },
  ...(config.store ? [{ type: "products" as const, title: "", text: "" }] : []),
];

export const sectionTypes = sections.map((s) => s.type);

export function blankSection(type: string, takenIds: string[]): Section {
  let n = 1;
  let id = type;
  while (takenIds.includes(id)) id = `${type}-${++n}`;
  return structuredClone({ ...sections.find((s) => s.type === type)!, id, navLabel: "", hidden: false }) as Section;
}
