import { useTranslation } from "react-i18next";
import { SECTION_IDS, sectionHref } from "../../config/sections";
import Leaf from "../ui/Leaf";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section id={SECTION_IDS.home} className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow label">{t("hero.eyebrow")}</p>
          <h1>
            {t("hero.titleA")}
            <br />
            {t("hero.titleB")} <em>{t("hero.titleAccent")}</em>
          </h1>
          <p className="lead">{t("hero.subtitle")}</p>
          <div className="btn-row">
            <WhatsAppLink className="btn btn-primary">{t("common.bookConsultation")}</WhatsAppLink>
            <a className="btn btn-ghost" href={sectionHref("services")}>
              {t("common.seeTreatments")}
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
