import { useTranslation } from "react-i18next";
import "./full.css";

export default function HeroBadge() {
  const { t } = useTranslation();
  return <div className="hero-badge">{t("full.heroBadge")}</div>;
}
