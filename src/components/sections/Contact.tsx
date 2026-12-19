import { useTranslation } from "react-i18next";
import { HOURS } from "../../data/hours";
import ContactForm from "../forms/ContactForm";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Contact.css";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <Section anchor="contact" className="contact" innerClassName="split align-start">
      <div>
        <SectionHeading title={t("contact.title")} subtitle={t("contact.subtitle")} className="flush" />
        <WhatsAppLink className="btn btn-primary">{t("common.whatsapp")}</WhatsAppLink>
        <dl className="contact-details">
          <div>
            <dt className="label">{t("contact.locationLabel")}</dt>
            <dd>{t("contact.location")}</dd>
          </div>
          <div>
            <dt className="label">{t("contact.hoursLabel")}</dt>
            <dd>
              {HOURS.map((h) => (
                <span key={h.days} className="block">
                  {t(`contact.days.${h.days}`)} · {"opens" in h ? `${h.opens} - ${h.closes}` : t("contact.closed")}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </Section>
  );
}
