import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import Field from "./Field";
import "./ContactForm.css";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function ContactForm() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  if (status === "sent") {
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
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const { botcheck, ...data } = Object.fromEntries(new FormData(form));
    if (botcheck) return setStatus("sent"); // bot filled the hidden field: drop it quietly
    if (!SITE.formKey) return setStatus("failed");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: SITE.formKey,
          subject: `Nuevo mensaje desde ${SITE.url.replace(/^https?:\/\//, "")}`,
          from_name: SITE.name,
        }),
      });
      const body = await res.json().catch(() => ({}));
      setStatus(res.ok && body.success === true ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const sending = status === "sending";

  return (
    <form className="card contact-card" onSubmit={onSubmit} noValidate>
      <h3>{t("form.title")}</h3>

      <Field name="name" label={t("form.name")} autoComplete="name" error={errors.name} />
      <Field name="email" label={t("form.email")} type="email" autoComplete="email" error={errors.email} />
      <Field as="textarea" name="message" label={t("form.message")} rows={4} error={errors.message} />

      <input type="text" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <p className="error" role="alert">
        {status === "failed" ? t("form.error") : ""}
      </p>

      <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
        {sending ? t("form.sending") : t("form.submit")}
      </button>
    </form>
  );
}
