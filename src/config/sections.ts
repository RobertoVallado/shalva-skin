// Single source of truth for in-page anchors and navigation order.
export const SECTION_IDS = {
  home: "inicio",
  services: "tratamientos",
  about: "nosotros",
  contact: "contacto",
} as const;

export type SectionKey = keyof typeof SECTION_IDS;

export const NAV_SECTIONS = ["services", "about", "contact"] as const satisfies readonly SectionKey[];

export const sectionHref = (key: SectionKey) => `#${SECTION_IDS[key]}`;
