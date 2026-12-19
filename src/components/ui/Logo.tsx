import { SITE } from "../../config/site";
import { sectionHref } from "../../config/sections";
import "./Logo.css";

type Props = { variant?: "dark" | "light"; onClick?: () => void };

export default function Logo({ variant = "dark", onClick }: Props) {
  return (
    <a href={sectionHref("home")} className={`logo logo-${variant}`} onClick={onClick} aria-label={SITE.name}>
      <span className="logo-mark">{SITE.brand.mark}</span>
      <span className="logo-sub label">{SITE.brand.sub}</span>
    </a>
  );
}
