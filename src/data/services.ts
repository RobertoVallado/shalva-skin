// Treatment ids, in display order. Copy lives in locales under services.items.<id>.
export const SERVICES = ["deepCleanse", "highFrequency", "hifu", "footMassage"] as const;

export type ServiceId = (typeof SERVICES)[number];
