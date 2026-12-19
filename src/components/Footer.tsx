import { useTranslation } from "react-i18next";
import { SITE, whatsappLink } from "../config/site";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="logo light">
            <span className="logo-mark">Shalva</span>
            <span className="logo-sub">Skin Studio</span>
          </p>
          <p className="footer-tagline">{t("footer.tagline")}</p>
        </div>
        <div>
          <h4>{t("footer.explore")}</h4>
          <a href="#tratamientos">{t("nav.services")}</a>
          <a href="#proceso">{t("nav.process")}</a>
          <a href="#nosotros">{t("nav.about")}</a>
          <a href="#visitanos">{t("nav.visit")}</a>
        </div>
        <div>
          <h4>{t("footer.follow")}</h4>
          <a href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noreferrer">Instagram</a>
          <a href={whatsappLink(t("whatsappMessage"))} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        © {year} {SITE.name}. {t("footer.rights")}
      </div>
    </footer>
  );
}
