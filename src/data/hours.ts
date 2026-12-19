// Opening hours. Entries without `time` render as closed.
export const HOURS = [
  { days: "tueFri", time: "10:00 – 19:00" },
  { days: "sat", time: "9:00 – 15:00" },
  { days: "sunMon" },
] as const satisfies readonly { days: string; time?: string }[];
