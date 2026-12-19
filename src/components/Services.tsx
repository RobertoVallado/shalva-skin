import { useTranslation } from "react-i18next";
import { whatsappLink } from "../config/site";

type Item = { name: string; tag: string; text: string; duration: string };
const TONES = ["tone-sand", "tone-blush", "tone-sage", "tone-clay", "tone-sage", "tone-blush"];

export default function Services() {
  const { t } = useTranslation();
  const items = t("services.items", { returnObjects: true }) as Item[];

  return (
    <section id="tratamientos" className="section services">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">✦ {t("services.eyebrow")}</p>
          <h2>{t("services.title")}</h2>
          <span className="rule" />
          <p>{t("services.subtitle")}</p>
        </div>
        <div className="services-grid">
          {items.map((s, i) => (
            <article key={s.name} className="service-card">
              <div className={`service-media ${TONES[i % TONES.length]}`}>
                <span className="service-tag">{s.tag}</span>
                <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="service-body">
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <div className="service-foot">
                  <span className="duration">
                    <span className="sr-only">{t("services.duration")}: </span>◷ {s.duration}
                  </span>
                  <a
                    className="text-link"
                    href={whatsappLink(`${t("whatsappMessage")} (${s.name})`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("services.book")} →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="fine-print">✦ {t("services.note")}</p>
      </div>
    </section>
  );
}
