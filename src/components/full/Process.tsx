import { useTranslation } from "react-i18next";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import "./full.css";

export default function Process() {
  const { t } = useTranslation();
  const steps = t("full.process.steps", { returnObjects: true });

  return (
    <Section anchor="process">
      <SectionHeading align="center" title={t("full.process.title")} />
      <ol className="process-list">
        {steps.map((step) => (
          <li key={step.title} className="process-step">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
