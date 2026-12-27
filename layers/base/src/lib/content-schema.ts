import { z } from "zod";

const text = z.string().trim().max(5000);
const short = z.string().trim().max(300);
const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a colour like #1a2b3c");

/** Blocks javascript: and other schemes, since these values end up in href. */
const link = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => v === "" || /^(\/(?!\/)|#|https?:\/\/|tel:|mailto:)/i.test(v), "Use a link that starts with https://, / or #");
const image = z
  .string()
  .trim()
  .max(1000)
  .refine((v) => v === "" || /^\/(?!\/)/.test(v), "Upload an image or use a path that starts with /");

const button = z.object({ label: short, href: link });
const common = {
  id: z.string().regex(/^[a-z][a-z0-9-]*$/, "Use small English letters, numbers and dashes"),
  navLabel: short.default(""),
  hidden: z.boolean().default(false),
};

export const sectionSchema = z.discriminatedUnion("type", [
  z.object({
    ...common,
    type: z.literal("hero"),
    variant: z.enum(["panorama", "shelf", "block", "split"]),
    title: short,
    text,
    primary: button,
    secondary: button,
    image,
    imageAlt: short.default(""),
  }),
  z.object({
    ...common,
    type: z.literal("listings"),
    title: short,
    text,
    items: z
      .array(z.object({ title: short, location: short, kind: short.default(""), price: short, specs: z.array(short).max(10), image, status: short.default("") }))
      .max(100),
  }),
  z.object({
    ...common,
    type: z.literal("features"),
    title: short,
    text,
    items: z.array(z.object({ title: short, text })).max(30),
  }),
  z.object({
    ...common,
    type: z.literal("steps"),
    title: short,
    items: z.array(z.object({ title: short, text })).max(12),
  }),
  z.object({
    ...common,
    type: z.literal("menu"),
    title: short,
    text,
    groups: z
      .array(z.object({ title: short, image: image.default(""), items: z.array(z.object({ name: short, text, price: short })).max(60) }))
      .max(20),
  }),
  z.object({
    ...common,
    type: z.literal("about"),
    title: short,
    text,
    points: z.array(short).max(12),
    image,
    imageAlt: short.default(""),
  }),
  z.object({
    ...common,
    type: z.literal("gallery"),
    title: short,
    items: z.array(z.object({ image, caption: short })).max(40),
  }),
  z.object({
    ...common,
    type: z.literal("testimonials"),
    title: short,
    items: z.array(z.object({ quote: text, name: short })).max(30),
  }),
  z.object({
    ...common,
    type: z.literal("faq"),
    title: short,
    items: z.array(z.object({ question: short, answer: text })).max(40),
  }),
  z.object({ ...common, type: z.literal("products"), title: short, text }),
  z.object({ ...common, type: z.literal("contact"), title: short, text, showForm: z.boolean() }),
]);

export const siteSchema = z.object({
  name: short.min(1),
  description: text,
  logo: image,
  contact: z.object({
    phone: short,
    whatsapp: z.string().regex(/^\d{0,15}$/, "Digits only, with the country code: 2010..."),
    email: short,
    address: short,
    mapUrl: link,
    hours: z.array(z.object({ days: short, time: short })).max(14),
  }),
  social: z.object({ facebook: link, instagram: link, tiktok: link }),
  theme: z.object({ background: hex, surface: hex, ink: hex, primary: hex, accent: hex }),
  shipping: z.object({ fee: z.number().min(0).max(1_000_000), freeOver: z.number().min(0).max(100_000_000) }),
  sections: z
    .array(sectionSchema)
    .max(30)
    .refine((s) => new Set(s.map((x) => x.id)).size === s.length, "Two sections share the same id"),
});

export type Site = z.infer<typeof siteSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type SectionOf<T extends Section["type"]> = Extract<Section, { type: T }>;
