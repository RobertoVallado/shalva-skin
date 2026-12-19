import { useTranslation } from "react-i18next";
import { SITE, whatsappLink } from "../config/site";
import ContactForm from "./ContactForm";

export default function Visit() {
  const { t } = useTranslation();
  const hours = t("visit.hours", { returnObjects: true }) as string[];

  return (
    <section id="visitanos" className="section visit">
      <div className="container visit-grid">
        <div className="visit-info">
          <p className="eyebrow">✦ {t("visit.eyebrow")}</p>
          <h2>{t("visit.title")}</h2>
          <span className="rule" />
          <p className="lead">{t("visit.subtitle")}</p>

          <dl className="visit-list">
            <div>
              <dt>{t("visit.addressLabel")}</dt>
              <dd>{t("visit.address")}</dd>
            </div>
            <div>
              <dt>{t("visit.hoursLabel")}</dt>
              <dd>
                {hours.map((h) => (
                  <span key={h} className="block">{h}</span>
                ))}
                <em className="block muted">{t("visit.byAppointment")}</em>
              </dd>
            </div>
            <div>
              <dt>{t("visit.contactLabel")}</dt>
              <dd>
                <a className="block" href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <a className="block" href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noreferrer">
                  @{SITE.instagram}
                </a>
              </dd>
            </div>
          </dl>

          <a className="btn btn-primary" href={whatsappLink(t("whatsappMessage"))} target="_blank" rel="noreferrer">
            {t("visit.whatsapp")}
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
