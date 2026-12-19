import { useTranslation } from "react-i18next";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import "./Process.css";

export default function Process() {
  const { t } = useTranslation();
  const steps = t("process.steps", { returnObjects: true });

  return (
    <Section anchor="process">
      <SectionHeading align="center" eyebrow={t("sections.process")} title={t("process.title")} />
      <ol className="card-grid cols-4 numbered process-list">
        {steps.map((step) => (
          <li key={step.title} className="process-step">
            <span className="step-num counter" aria-hidden="true" />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
