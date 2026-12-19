import type { SectionKey } from "../../config/sections";
import type { ServiceId } from "../../data/services";

// Data used only by the full (presentation) version.

/** "whatsapp" opens a chat; any other target scrolls to that section. */
export const INTENTS = [
  { id: "relax", icon: "☾", target: "services" },
  { id: "skin", icon: "✧", target: "services" },
  { id: "first", icon: "❀", target: "whatsapp" },
] as const satisfies readonly { id: string; icon: string; target: SectionKey | "whatsapp" }[];

/** Prices in MXN, from the official treatment menu. Shown only in the full version. */
export const SERVICE_PRICES: Record<ServiceId, number> = {
  deepCleanse: 300,
  highFrequency: 400,
  hifu: 400,
  footMassage: 200,
};
