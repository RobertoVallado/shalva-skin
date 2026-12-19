import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";
import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import { SERVICES } from "../../data/services";
import Field from "./Field";
import "./ContactForm.css";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function ContactForm() {
  const { t } = useTranslation();
  const [state, handleSubmit] = useForm(SITE.formspreeId);
  const [errors, setErrors] = useState<Errors>({});
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.succeeded) successRef.current?.focus();
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <div ref={successRef} tabIndex={-1} className="card contact-card success" role="status">
        <p className="success-mark">✦</p>
        <p>{t("form.success")}</p>
      </div>
    );
  }

  const validate = (form: HTMLFormElement): Errors => {
    const value = (n: FieldName) => String(new FormData(form).get(n) ?? "").trim();
    const email = value("email");
    return {
      ...(!value("name") && { name: t("form.nameRequired") }),
      ...(!email
        ? { email: t("form.emailRequired") }
        : !EMAIL_RE.test(email) && { email: t("form.emailInvalid") }),
      ...(!value("message") && { message: t("form.messageRequired") }),
    };
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(e.currentTarget);
    setErrors(found);
    if (Object.keys(found).length === 0) await handleSubmit(e);
  };

  const serverError = state.errors !== null && !state.submitting;

  return (
    <form className="card contact-card" onSubmit={onSubmit} noValidate>
      <h3>{t("form.title")}</h3>

      <Field name="name" label={t("form.name")} autoComplete="name" error={errors.name} />
      <Field name="email" label={t("form.email")} type="email" autoComplete="email" error={errors.email} />
      <Field as="select" name="interest" label={t("form.interest")} defaultValue="">
        <option value="">{t("form.interestDefault")}</option>
        {SERVICES.map(({ id }) => (
          <option key={id} value={id}>
            {t(`services.items.${id}.name`)}
          </option>
        ))}
      </Field>
      <Field as="textarea" name="message" label={t("form.message")} rows={4} error={errors.message} />

      <input type="text" name="_gotcha" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <p className="error" role="alert">
        {serverError ? t("form.error") : ""}
      </p>

      <button type="submit" className="btn btn-primary btn-block" disabled={state.submitting}>
        {state.submitting ? t("form.sending") : t("form.submit")}
      </button>
    </form>
  );
}
