import { useTranslation } from "react-i18next";
import Leaf from "../ui/Leaf";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import "./About.css";

export default function About() {
  const { t } = useTranslation();

  return (
    <Section anchor="about" innerClassName="split">
      <div className="about-frame" aria-hidden="true">
        <span className="about-word">שלווה</span>
        <Leaf className="about-leaf" />
      </div>
      <div>
        <SectionHeading title={t("about.title")} className="flush" />
        <p>{t("about.text")}</p>
        <p className="signature">{t("about.signature")}</p>
      </div>
    </Section>
  );
}
