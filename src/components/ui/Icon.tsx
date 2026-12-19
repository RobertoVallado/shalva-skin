// Minimal line icons (24x24, stroke = currentColor).
const PATHS = {
  chat: "M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.6A8.5 8.5 0 1 1 21 12Z",
  close: "M6 6l12 12M18 6 6 18",
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  pen: "M4 20h4L19 9l-4-4L4 16v4Z M13.5 6.5l4 4",
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
