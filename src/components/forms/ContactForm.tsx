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

    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return setStatus("sent"); // bot filled the hidden field: drop it quietly
    if (!SITE.formEndpoint) return setStatus("failed");

    setStatus("sending");
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `Nuevo mensaje desde ${SITE.url.replace(/^https?:\/\//, "")}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const body = await res.json().catch(() => ({}));
      // FormSubmit answers success as the string "true"; before activation it answers "false".
      setStatus(res.ok && String(body.success) === "true" ? "sent" : "failed");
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

      <input type="text" name="_honey" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <p className="error" role="alert">
        {status === "failed" ? t("form.error") : ""}
      </p>

      <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
        {sending ? t("form.sending") : t("form.submit")}
      </button>
    </form>
  );
}
