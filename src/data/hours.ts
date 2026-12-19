// Opening hours (24h): drives the Contact section and schema.org openingHours.
export const HOURS = [
  { days: "monWedFri", dayOfWeek: ["Monday", "Wednesday", "Friday"], opens: "16:00", closes: "19:00" },
  { days: "sat", dayOfWeek: ["Saturday"], opens: "09:00", closes: "19:00" },
  { days: "sun", dayOfWeek: ["Sunday"], opens: "15:00", closes: "19:00" },
] as const;

/** "16:00" -> "4:00 pm", matching the studio's printed materials. */
export const to12h = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};
