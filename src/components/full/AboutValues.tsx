import { useTranslation } from "react-i18next";
import "./full.css";

export default function AboutValues() {
  const { t } = useTranslation();
  const values = t("full.aboutValues", { returnObjects: true });
  return (
    <ul className="about-values">
      {values.map((v) => (
        <li key={v}>{v}</li>
      ))}
    </ul>
  );
}
