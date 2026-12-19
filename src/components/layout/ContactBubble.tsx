import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import { FOOTER_ID, sectionHref } from "../../config/sections";
import Anchor from "../ui/Anchor";
import Icon, { type IconName } from "../ui/Icon";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./ContactBubble.css";

const PANEL_ID = "contact-bubble-panel";

/** Floating contact button with a small panel of ways to reach the studio. */
export default function ContactBubble() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  // True while an on-page button that does the same job (marked data-cta) is on screen.
  // Starts true: pages load at the hero, whose booking buttons are in view.
  const [ctaInView, setCtaInView] = useState(true);
  const [typing, setTyping] = useState(false);
  const [focused, setFocused] = useState(false);
  // Shown first as a labeled pill so its purpose is clear, then it settles into the icon.
  const [extended, setExtended] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Never step aside while someone is using it.
  const hidden = (ctaInView || typing) && !open && !focused;

  // Invert colors while the (same-toned) footer sits behind the button.
  useEffect(() => {
    const footer = document.getElementById(FOOTER_ID);
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setOverFooter(entry.isIntersecting), {
      rootMargin: "0px 0px -50px 0px",
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  // Step aside only while an equivalent button is really on screen: half of it visible,
  // or (for tall blocks such as the form) at least 200px of it.
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.intersectionRatio >= 0.5 || e.intersectionRect.height >= 200) visible.add(e.target);
          else visible.delete(e.target);
        }
        setCtaInView(visible.size > 0);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    document.querySelectorAll("[data-cta]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Out of the way while a text field has focus (on phones the keyboard is open).
  useEffect(() => {
    const isField = (el: EventTarget | null) => el instanceof HTMLElement && el.matches("input, textarea, select");
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  // Collapse the label a few seconds after the button first shows up.
  useEffect(() => {
    if (hidden || !extended) return;
    const timer = window.setTimeout(() => setExtended(false), 4000);
    return () => window.clearTimeout(timer);
  }, [hidden, extended]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const option = (icon: IconName, title: string, hint: string) => (
    <>
      <span className="bubble-icon">
        <Icon name={icon} />
      </span>
      <span>
        <span className="bubble-title">{title}</span>
        <span className="bubble-hint">{hint}</span>
      </span>
    </>
  );

  return (
    <div
      ref={rootRef}
      className="contact-bubble"
      data-over-footer={overFooter}
      data-hidden={hidden}
      data-extended={extended && !open}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <div id={PANEL_ID} className="bubble-panel" data-open={open} role="dialog" aria-label={t("bubble.title")}>
        <div className="bubble-head">
          <p className="bubble-heading">{t("bubble.title")}</p>
          <p className="bubble-sub">{t("bubble.subtitle")}</p>
        </div>
        <div className="bubble-options">
          <WhatsAppLink className="bubble-option" onClick={close}>
            {option("chat", "WhatsApp", SITE.phoneDisplay)}
          </WhatsAppLink>
          {SITE.links.email && (
            <Anchor className="bubble-option" href={SITE.links.email} onClick={close}>
              {option("mail", t("bubble.email"), SITE.email ?? "")}
            </Anchor>
          )}
          <a className="bubble-option" href={sectionHref("contact")} onClick={close}>
            {option("pen", t("form.title"), t("bubble.formHint"))}
          </a>
        </div>
      </div>
      <button
        ref={toggleRef}
        type="button"
        className="bubble-toggle"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={t(open ? "bubble.close" : "bubble.open")}
        onClick={() => {
          setOpen((o) => !o);
          setExtended(false);
        }}
      >
        <Icon name={open ? "close" : "chat"} size={24} />
        <span className="bubble-label" aria-hidden="true">
          {t("common.book")}
        </span>
      </button>
    </div>
  );
}
