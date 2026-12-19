import type { ReactNode } from "react";
import "./Disclosure.css";

type Props = {
  title: ReactNode;
  children: ReactNode;
  /** "note" is a quieter variant for side information. */
  variant?: "default" | "note";
};

/**
 * Accordion item on native <details>: keyboard and screen-reader support built in, works
 * before hydration, and the content stays in the HTML for search engines.
 */
export default function Disclosure({ title, children, variant = "default" }: Props) {
  return (
    <details className={`disclosure disclosure-${variant}`}>
      <summary>
        <span className="disclosure-title">{title}</span>
        <span className="disclosure-icon" aria-hidden="true" />
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}
