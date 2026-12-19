import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import { HOURS, to12h } from "../../data/hours";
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
        <WhatsAppLink className="btn btn-primary" data-cta>
          {t("common.whatsapp")}
        </WhatsAppLink>
        <dl className="contact-details">
          <div>
            <dt className="label">{t("contact.whatsappLabel")}</dt>
            <dd>
              <WhatsAppLink>{SITE.phoneDisplay}</WhatsAppLink>
            </dd>
          </div>
          <div>
            <dt className="label">{t("contact.coverageLabel")}</dt>
            <dd>
              {t("contact.coverage")}
              <small className="block">{t("contact.coverageNote")}</small>
            </dd>
          </div>
          <div>
            <dt className="label">{t("contact.hoursLabel")}</dt>
            <dd>
              {HOURS.map((h) => (
                <span key={h.days} className="block">
                  {t(`contact.days.${h.days}`)}{"\u00a0· "}
                  {t("contact.timeRange", { opens: to12h(h.opens), closes: to12h(h.closes) })}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </div>
      {/* Stable wrapper: the form swaps to a thank-you card after sending. */}
      <div data-cta>
        <ContactForm />
      </div>
    </Section>
  );
}
