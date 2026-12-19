import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type Common = { name: string; label: string; error?: string };
type Props =
  | (Common & { as?: "input" } & InputHTMLAttributes<HTMLInputElement>)
  | (Common & { as: "textarea" } & TextareaHTMLAttributes<HTMLTextAreaElement>);

/** Labelled form control with an accessible, linked error message. */
export default function Field({ name, label, error, as = "input", ...rest }: Props) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const a11y = {
    id,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {as === "textarea" ? (
        <textarea {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...a11y} />
      ) : (
        <input {...(rest as InputHTMLAttributes<HTMLInputElement>)} {...a11y} />
      )}
      {error && (
        <small id={errorId} className="error">
          {error}
        </small>
      )}
    </div>
  );
}
