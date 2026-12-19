// Treatment ids, in display order. Copy lives in locales under services.items.<id>.
export const SERVICES = ["consultation", "signature", "glow", "peel", "acne", "addons"] as const;

export type ServiceId = (typeof SERVICES)[number];
