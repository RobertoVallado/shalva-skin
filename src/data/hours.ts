// Opening hours: drives the Visit section and the schema.org openingHours.
// Entries without opens/closes render as closed.
export const HOURS = [
  { days: "tueFri", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
  { days: "sat", dayOfWeek: ["Saturday"], opens: "09:00", closes: "15:00" },
  { days: "sunMon", dayOfWeek: ["Sunday", "Monday"] },
] as const satisfies readonly { days: string; dayOfWeek: readonly string[]; opens?: string; closes?: string }[];
