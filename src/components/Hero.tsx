import { useTranslation } from "react-i18next";
import { whatsappLink } from "../config/site";
import Leaf from "./Leaf";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">✦ {t("hero.eyebrow")}</p>
          <h1>
            {t("hero.titleA")}
            <br />
            {t("hero.titleB")} <em>{t("hero.titleAccent")}</em>
          </h1>
          <p className="lead">{t("hero.subtitle")}</p>
          <div className="btn-row">
            <a className="btn btn-primary" href={whatsappLink(t("whatsappMessage"))} target="_blank" rel="noreferrer">
              {t("hero.ctaPrimary")}
            </a>
            <a className="btn btn-ghost" href="#tratamientos">
              {t("hero.ctaSecondary")}
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="arch">
            <div className="arch-glow" />
            <Leaf className="arch-leaf" />
          </div>
          <div className="hero-badge">{t("hero.badge")}</div>
        </div>
      </div>
    </section>
  );
}
