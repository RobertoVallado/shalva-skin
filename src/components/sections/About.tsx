import { useTranslation } from "react-i18next";
import { useVariant } from "../../hooks/useVariant";
import AboutValues from "../full/AboutValues";
import Photo from "../ui/Photo";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import "./About.css";

export default function About() {
  const { t } = useTranslation();
  const full = useVariant() === "full";

  return (
    <Section anchor="about" innerClassName="split">
      <div className="about-frame">
        <Photo id="about" />
      </div>
      <div>
        <SectionHeading title={t("about.title")} className="flush" />
        <p>{t("about.text")}</p>
        <p className="signature">{t("about.signature")}</p>
        {full && <AboutValues />}
      </div>
    </Section>
  );
}
