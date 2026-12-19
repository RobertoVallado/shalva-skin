import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useTranslation } from "react-i18next";
import { SITE } from "../config/site";

type Errors = { name?: string; email?: string; message?: string };

export default function ContactForm() {
  const { t } = useTranslation();
  const [state, handleSubmit] = useForm(SITE.formspreeId);
  const [errors, setErrors] = useState<Errors>({});
  const services = (t("services.items", { returnObjects: true }) as { name: string }[]).map((s) => s.name);

  if (state.succeeded) {
    return (
      <div className="contact-card success">
        <p className="success-mark">✦</p>
        <p>{t("form.success")}</p>
      </div>
    );
  }

  const validate = (form: HTMLFormElement): Errors => {
    const get = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? "";
    const e: Errors = {};
    if (!get("name")) e.name = t("form.nameRequired");
    const email = get("email");
    if (!email) e.email = t("form.emailRequired");
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = t("form.emailInvalid");
    if (!get("message")) e.message = t("form.messageRequired");
    return e;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = validate(e.currentTarget);
    setErrors(v);
    if (Object.keys(v).length === 0) await handleSubmit(e);
  };

  return (
    <form className="contact-card" onSubmit={onSubmit} noValidate>
      <h3>{t("form.title")}</h3>

      <label className="field">
        <span>{t("form.name")}</span>
        <input name="name" type="text" autoComplete="name" />
        {errors.name && <small className="error">{errors.name}</small>}
      </label>

      <label className="field">
        <span>{t("form.email")}</span>
        <input name="email" type="email" autoComplete="email" />
        {errors.email && <small className="error">{errors.email}</small>}
        <ValidationError field="email" errors={state.errors} className="error" />
      </label>

      <label className="field">
        <span>{t("form.interest")}</span>
        <select name="interest" defaultValue="">
          <option value="">{t("form.interestDefault")}</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>{t("form.message")}</span>
        <textarea name="message" rows={4} />
        {errors.message && <small className="error">{errors.message}</small>}
      </label>

      <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      {state.errors && Object.keys(errors).length === 0 && !state.submitting && (
        <small className="error">{t("form.error")}</small>
      )}

      <button type="submit" className="btn btn-primary full" disabled={state.submitting}>
        {state.submitting ? t("form.sending") : t("form.submit")}
      </button>
    </form>
  );
}
