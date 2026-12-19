import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import { FOOTER_ID, SECTION_IDS, sectionHref } from "../../config/sections";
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
  // Starts hidden: pages load at the hero, which has its own booking buttons.
  const [sectionInView, setSectionInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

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

  // Step aside while the hero or the Contact section is on screen: both already offer
  // the same booking options right there.
  useEffect(() => {
    const targets = [SECTION_IDS.home, SECTION_IDS.contact]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setSectionInView(visible.size > 0);
        if (visible.size > 0) setOpen(false);
      },
      { threshold: 0.15 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
    <div ref={rootRef} className="contact-bubble" data-over-footer={overFooter} data-hidden={sectionInView}>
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
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name={open ? "close" : "chat"} size={24} />
      </button>
    </div>
  );
}
