import type { Variant } from "./pages";

// Single source of truth for in-page anchors and navigation order.
export const SECTION_IDS = {
  home: "inicio",
  services: "tratamientos",
  process: "proceso",
  about: "nosotros",
  contact: "contacto",
} as const;

export type SectionKey = keyof typeof SECTION_IDS;

/** Sections that appear in navigation (each has a sections.<key> label). */
export type NavSection = Exclude<SectionKey, "home">;

export const NAV_SECTIONS: Record<Variant, readonly NavSection[]> = {
  minimal: ["services", "about", "contact"],
  full: ["services", "process", "about", "contact"],
};

/** Footer element id (the floating contact button watches it to stay visible). */
export const FOOTER_ID = "pie";

export const sectionHref = (key: SectionKey) => `#${SECTION_IDS[key]}`;
