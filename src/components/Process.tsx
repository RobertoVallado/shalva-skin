import { useTranslation } from "react-i18next";

type Step = { title: string; text: string };

export default function Process() {
  const { t } = useTranslation();
  const steps = t("process.steps", { returnObjects: true }) as Step[];

  return (
    <section id="proceso" className="section process">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">✦ {t("process.eyebrow")}</p>
          <h2>{t("process.title")}</h2>
          <span className="rule" />
        </div>
        <ol className="process-grid">
          {steps.map((s, i) => (
            <li key={s.title} className="process-step">
              <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
