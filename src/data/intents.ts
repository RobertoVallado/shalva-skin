import type { SectionKey } from "../config/sections";

// "booking" opens WhatsApp; any other target scrolls to that section.
export const INTENTS = [
  { id: "relax", icon: "☾", target: "services", linkKey: "intent.items.relax.link" },
  { id: "skin", icon: "✧", target: "services", linkKey: "common.seeTreatments" },
  { id: "first", icon: "❀", target: "booking", linkKey: "common.bookConsultation" },
] as const satisfies readonly { id: string; icon: string; target: SectionKey | "booking"; linkKey: string }[];
