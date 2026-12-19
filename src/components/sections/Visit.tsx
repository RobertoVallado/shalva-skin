import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import { HOURS } from "../../data/hours";
import ContactForm from "../forms/ContactForm";
import Anchor from "../ui/Anchor";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Visit.css";

export default function Visit() {
  const { t } = useTranslation();

  const details = [
    { label: t("visit.addressLabel"), content: t("visit.address") },
    {
      label: t("visit.hoursLabel"),
      content: (
        <>
          {HOURS.map((h) => (
            <span key={h.days} className="block">
              {t(`visit.days.${h.days}`)} · {"opens" in h ? `${h.opens} - ${h.closes}` : t("visit.closed")}
            </span>
          ))}
          <em className="block">{t("visit.byAppointment")}</em>
        </>
      ),
    },
    {
      label: t("visit.contactLabel"),
      content: (
        <>
          <Anchor className="block" href={SITE.links.email}>{SITE.email}</Anchor>
          <Anchor className="block" href={SITE.links.instagram}>@{SITE.instagram}</Anchor>
        </>
      ),
    },
  ];

  return (
    <Section anchor="visit" innerClassName="split align-start">
      <div>
        <SectionHeading eyebrow={t("sections.visit")} title={t("visit.title")} subtitle={t("visit.subtitle")} className="flush" />
        <dl className="visit-list">
          {details.map(({ label, content }) => (
            <div key={label}>
              <dt className="label">{label}</dt>
              <dd>{content}</dd>
            </div>
          ))}
        </dl>
        <WhatsAppLink className="btn btn-primary">{t("visit.whatsapp")}</WhatsAppLink>
      </div>
      <ContactForm />
    </Section>
  );
}
