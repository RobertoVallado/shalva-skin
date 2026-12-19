type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, subtitle, align = "start", className = "" }: Props) {
  return (
    <div className={`section-head ${align === "center" ? "center" : ""} ${className}`}>
      {eyebrow && <p className="eyebrow label">{eyebrow}</p>}
      <h2>{title}</h2>
      <span className="rule" />
      {subtitle && <p className="lead">{subtitle}</p>}
    </div>
  );
}
