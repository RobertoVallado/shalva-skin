import { useTranslation } from "react-i18next";
import Leaf from "./Leaf";

export default function About() {
  const { t } = useTranslation();
  const values = t("about.values", { returnObjects: true }) as string[];

  return (
    <section id="nosotros" className="section about">
      <div className="container about-grid">
        <div className="about-visual" aria-hidden="true">
          <div className="about-frame">
            <span className="about-word">שלווה</span>
            <Leaf className="about-leaf" />
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">✦ {t("about.eyebrow")}</p>
          <h2>{t("about.title")}</h2>
          <span className="rule" />
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
          <p className="signature">{t("about.signature")}</p>
          <ul className="values">
            {values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
