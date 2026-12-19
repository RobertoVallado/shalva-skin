// Single source of truth for in-page anchors and navigation order.
export const SECTION_IDS = {
  home: "inicio",
  services: "tratamientos",
  appointment: "tu-cita",
  contact: "contacto",
} as const;

export type SectionKey = keyof typeof SECTION_IDS;

/** Sections that appear in navigation (each has a sections.<key> label). */
export const NAV_SECTIONS = ["services", "appointment", "contact"] as const satisfies readonly Exclude<SectionKey, "home">[];

/** Footer element id (the floating contact button watches it to stay visible). */
export const FOOTER_ID = "pie";

export const sectionHref = (key: SectionKey) => `#${SECTION_IDS[key]}`;
