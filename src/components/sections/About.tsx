import { useTranslation } from "react-i18next";
import Leaf from "../ui/Leaf";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import "./About.css";

export default function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true });
  const values = t("about.values", { returnObjects: true });

  return (
    <Section anchor="about" className="about" innerClassName="split">
      <div className="about-frame" aria-hidden="true">
        <span className="about-word">שלווה</span>
        <Leaf className="about-leaf" />
      </div>
      <div>
        <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.title")} className="flush" />
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="signature">{t("about.signature")}</p>
        <ul className="star-list">
          {values.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
