const LEAF_ROWS = [30, 58, 86, 114, 142];

/** Decorative botanical line drawing; inherits `color`. */
export default function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 200" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M60 195C60 140 58 80 62 8" />
      {LEAF_ROWS.map((y, i) => (
        <g key={y}>
          <path d={`M60 ${y + 20}C${40 - i * 2} ${y + 10} ${24 - i * 2} ${y - 6} ${20 - i * 3} ${y - 18}C40 ${y - 14} 54 ${y} 60 ${y + 20}Z`} />
          <path d={`M61 ${y + 34}C${80 + i * 2} ${y + 24} ${96 + i * 2} ${y + 8} ${100 + i * 3} ${y - 4}C80 ${y} 66 ${y + 14} 61 ${y + 34}Z`} />
        </g>
      ))}
    </svg>
  );
}
