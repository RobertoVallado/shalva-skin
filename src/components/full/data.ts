import type { SectionKey } from "../../config/sections";
import type { ServiceId } from "../../data/services";

// Data used only by the full (presentation) version.

/** "whatsapp" opens a chat; any other target scrolls to that section. */
export const INTENTS = [
  { id: "relax", icon: "☾", target: "services" },
  { id: "skin", icon: "✧", target: "services" },
  { id: "first", icon: "❀", target: "whatsapp" },
] as const satisfies readonly { id: string; icon: string; target: SectionKey | "whatsapp" }[];

export const SERVICE_DURATIONS: Record<ServiceId, string> = {
  consultation: "30 min",
  signature: "90 min",
  glow: "45 min",
  peel: "60 min",
  acne: "75 min",
  addons: "30-60 min",
};
