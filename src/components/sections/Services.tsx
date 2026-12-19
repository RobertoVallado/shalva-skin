import { useTranslation } from "react-i18next";
import { SERVICES } from "../../data/services";
import Disclosure from "../ui/Disclosure";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Services.css";

export default function Services() {
  const { t } = useTranslation();

  return (
    <Section anchor="services" className="services">
      <SectionHeading align="center" title={t("services.title")} subtitle={t("services.subtitle")} />
      <div className="card service-panel">
        {SERVICES.map((id) => (
          <Disclosure key={id} title={t(`services.items.${id}.name`)}>
            <p>{t(`services.items.${id}.text`)}</p>
            <p className="detail">{t(`services.items.${id}.detail`)}</p>
          </Disclosure>
        ))}
      </div>
      <div className="service-note">
        <Disclosure variant="note" title={t("services.note.title")}>
          <p>{t("services.note.text")}</p>
        </Disclosure>
      </div>
      <div className="services-cta">
        <WhatsAppLink className="btn btn-primary">{t("common.whatsapp")}</WhatsAppLink>
      </div>
    </Section>
  );
}
