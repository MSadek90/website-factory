import type { ComponentType } from "react";
import type { Site } from "@/lib/content-schema";
import { Products } from "./Products";

export const extraSections: Record<string, ComponentType<{ section: never; site: Site }>> = { products: Products };
