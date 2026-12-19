import { useTranslation } from "react-i18next";
import { sectionHref } from "../../config/sections";
import { INTENTS } from "../../data/intents";
import { useWhatsAppHref } from "../../hooks/useWhatsAppHref";
import Anchor from "../ui/Anchor";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import "./Intent.css";

export default function Intent() {
  const { t } = useTranslation();
  const whatsappHref = useWhatsAppHref();

  return (
    <Section className="intent">
      <SectionHeading align="center" title={t("intent.title")} subtitle={t("intent.subtitle")} />
      <div className="card-grid cols-3">
        {INTENTS.map(({ id, icon, target, linkKey }) => (
          <Anchor
            key={id}
            className="card card-hover intent-card"
            href={target === "booking" ? whatsappHref("booking") : sectionHref(target)}
          >
            <span className="intent-icon" aria-hidden="true">{icon}</span>
            <h3>{t(`intent.items.${id}.title`)}</h3>
            <p>{t(`intent.items.${id}.text`)}</p>
            <span className="text-link label">{t(linkKey)} →</span>
          </Anchor>
        ))}
      </div>
    </Section>
  );
}
