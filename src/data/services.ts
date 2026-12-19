// Language-neutral service data. Copy lives in locales under services.items.<id>.
export type ServiceTone = "sand" | "blush" | "sage" | "clay";

export const SERVICES = [
  { id: "consultation", tone: "sand", duration: "30 min" },
  { id: "signature", tone: "blush", duration: "90 min" },
  { id: "glow", tone: "sage", duration: "45 min" },
  { id: "peel", tone: "clay", duration: "60 min" },
  { id: "acne", tone: "sage", duration: "75 min" },
  { id: "addons", tone: "blush", duration: "30–60 min" },
] as const satisfies readonly { id: string; tone: ServiceTone; duration: string }[];

export type ServiceId = (typeof SERVICES)[number]["id"];
