import { useTranslation } from "react-i18next";
import { whatsappLink } from "../config/site";

type Item = { title: string; text: string; link: string };
const ICONS = ["☾", "✧", "❀"];

export default function Intent() {
  const { t } = useTranslation();
  const items = t("intent.items", { returnObjects: true }) as Item[];
  const hrefs = ["#tratamientos", "#tratamientos", whatsappLink(t("whatsappMessage"))];

  return (
    <section className="section intent">
      <div className="container">
        <div className="section-head center">
          <h2>{t("intent.title")}</h2>
          <span className="rule" />
          <p>{t("intent.subtitle")}</p>
        </div>
        <div className="intent-grid">
          {items.map((item, i) => (
            <a
              key={item.title}
              className="intent-card"
              href={hrefs[i]}
              {...(i === 2 ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <span className="intent-icon">{ICONS[i]}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="text-link">{item.link} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
