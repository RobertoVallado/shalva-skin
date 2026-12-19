import { useTranslation } from "react-i18next";
import { SECTION_IDS, sectionHref } from "../../config/sections";
import Photo from "../ui/Photo";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section id={SECTION_IDS.home} className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>
            <span className="eyebrow label">{t("hero.eyebrow")}</span>
            {t("hero.titleA")}
            <br />
            {t("hero.titleB")} <em>{t("hero.titleAccent")}</em>
          </h1>
          <p className="lead">{t("hero.subtitle")}</p>
          <div className="btn-row" data-cta>
            <WhatsAppLink className="btn btn-primary">{t("common.whatsapp")}</WhatsAppLink>
            <a className="btn btn-ghost" href={sectionHref("contact")}>
              {t("form.title")}
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="arch">
            <Photo id="hero" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
