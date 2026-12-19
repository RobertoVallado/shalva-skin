import { useTranslation } from "react-i18next";
import { SERVICES } from "../../data/services";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Services.css";

export default function Services() {
  const { t } = useTranslation();

  return (
    <Section anchor="services" className="services">
      <SectionHeading eyebrow={t("services.eyebrow")} title={t("sections.services")} subtitle={t("services.subtitle")} />
      <div className="card-grid cols-3 numbered">
        {SERVICES.map(({ id, tone, duration }) => {
          const name = t(`services.items.${id}.name`);
          return (
            <article key={id} className="card card-hover service-card">
              <div className={`service-media tone-${tone}`}>
                <span className="service-tag label">{t(`services.items.${id}.tag`)}</span>
                <span className="service-num counter" aria-hidden="true" />
              </div>
              <div className="service-body">
                <h3>{name}</h3>
                <p>{t(`services.items.${id}.text`)}</p>
                <div className="service-foot">
                  <span className="duration">
                    <span className="sr-only">{t("services.duration")}: </span>◷ {duration}
                  </span>
                  <WhatsAppLink service={name} className="text-link label">
                    {t("services.book")} →
                  </WhatsAppLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="fine-print star">{t("services.note")}</p>
    </Section>
  );
}
