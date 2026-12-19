import { useTranslation } from "react-i18next";
import { APPOINTMENT_ITEMS } from "../../data/appointment";
import Disclosure from "../ui/Disclosure";
import Photo from "../ui/Photo";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./Appointment.css";

/** How an at-home visit works: what to prepare, the travel fee and short policies. */
export default function Appointment() {
  const { t } = useTranslation();

  return (
    <Section anchor="appointment" innerClassName="split">
      <div className="appointment-frame">
        <Photo id="appointment" />
      </div>
      <div>
        <SectionHeading title={t("appointment.title")} subtitle={t("appointment.intro")} className="flush" />
        <div className="appointment-list">
          {APPOINTMENT_ITEMS.map((id) => (
            <Disclosure key={id} title={t(`appointment.items.${id}.title`)}>
              <p>{t(`appointment.items.${id}.text`)}</p>
            </Disclosure>
          ))}
        </div>
        <WhatsAppLink className="btn btn-primary" data-cta>
          {t("common.whatsapp")}
        </WhatsAppLink>
      </div>
    </Section>
  );
}
