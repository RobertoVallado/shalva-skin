import { useTranslation } from "react-i18next";
import { sectionHref } from "../../config/sections";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import WhatsAppLink from "../ui/WhatsAppLink";
import { INTENTS } from "./data";
import "./full.css";

export default function Intent() {
  const { t } = useTranslation();

  return (
    <Section>
      <SectionHeading align="center" title={t("full.intent.title")} subtitle={t("full.intent.subtitle")} />
      <div className="card-grid cols-3">
        {INTENTS.map(({ id, icon, target }) => {
          const body = (
            <>
              <span className="intent-icon" aria-hidden="true">{icon}</span>
              <h3>{t(`full.intent.items.${id}.title`)}</h3>
              <p>{t(`full.intent.items.${id}.text`)}</p>
              <span className="text-link label">{t(`full.intent.items.${id}.link`)} →</span>
            </>
          );
          return target === "whatsapp" ? (
            <WhatsAppLink key={id} className="card intent-card">{body}</WhatsAppLink>
          ) : (
            <a key={id} className="card intent-card" href={sectionHref(target)}>{body}</a>
          );
        })}
      </div>
    </Section>
  );
}
