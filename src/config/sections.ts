// Single source of truth for in-page anchors and navigation order.
export const SECTION_IDS = {
  home: "inicio",
  services: "tratamientos",
  process: "proceso",
  about: "nosotros",
  visit: "visitanos",
} as const;

export type SectionKey = keyof typeof SECTION_IDS;

export const NAV_SECTIONS = ["services", "process", "about", "visit"] as const satisfies readonly SectionKey[];

export const sectionHref = (key: SectionKey) => `#${SECTION_IDS[key]}`;
