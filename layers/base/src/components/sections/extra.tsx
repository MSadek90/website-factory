import type { ComponentType } from "react";
import type { Site } from "@/lib/content-schema";

/** Sections added by other layers (the store adds "products"). */
export const extraSections: Record<string, ComponentType<{ section: never; site: Site }>> = {};
