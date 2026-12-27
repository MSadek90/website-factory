import type { ComponentType } from "react";
import type { Section, Site } from "@/lib/content-schema";
import { About } from "./About";
import { Contact } from "./Contact";
import { extraSections } from "./extra";
import { Faq } from "./Faq";
import { Features } from "./Features";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Listings } from "./Listings";
import { Menu } from "./Menu";
import { Steps } from "./Steps";
import { Testimonials } from "./Testimonials";

// Each component accepts only its own section type; the key guarantees the match.
const registry: Record<string, ComponentType<{ section: never; site: Site }>> = {
  hero: Hero, listings: Listings, features: Features, steps: Steps, menu: Menu, about: About,
  gallery: Gallery, testimonials: Testimonials, faq: Faq, contact: Contact, ...extraSections,
};

export function Sections({ site }: { site: Site }) {
  return site.sections.filter((s: Section) => !s.hidden).map((section) => {
    const Component = registry[section.type];
    return Component ? <Component key={section.id} section={section as never} site={site} /> : null;
  });
}
