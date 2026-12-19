import settings from "../config/settings.json";

/** Day-group keys must match contact.days.<key> in the locales. */
type DayGroup = "monWedFri" | "sat" | "sun";
type Hours = { days: DayGroup; dayOfWeek: string[]; opens: string; closes: string };

/** Opening hours (24h), from settings.json. Drives the Contact section and schema.org. */
export const HOURS = settings.hours as Hours[];

const NBSP = "\u00a0";

/** "16:00" -> "4:00 pm" (non-breaking, so times never wrap mid-way). */
export const to12h = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${NBSP}${h < 12 ? "am" : "pm"}`;
};
