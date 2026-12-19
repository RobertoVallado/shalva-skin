import { useTranslation } from "react-i18next";
import { SERVICES } from "../../data/services";
import { useVariant } from "../../hooks/useVariant";
import ServiceMeta from "../full/ServiceMeta";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Services.css";

export default function Services() {
  const { t } = useTranslation();
  const full = useVariant() === "full";

  return (
    <Section anchor="services" className="services">
      <SectionHeading align="center" title={t("sections.services")} subtitle={t("services.subtitle")} />
      <ul className="card-grid cols-3 service-list">
        {SERVICES.map((id) => (
          <li key={id} className="card service-card">
            {full && <ServiceMeta id={id} />}
            <h3>{t(`services.items.${id}.name`)}</h3>
            <p>{t(`services.items.${id}.text`)}</p>
          </li>
        ))}
      </ul>
      <div className="services-cta">
        <WhatsAppLink className="btn btn-primary">{t("common.whatsapp")}</WhatsAppLink>
      </div>
    </Section>
  );
}
