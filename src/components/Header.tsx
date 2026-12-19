import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { whatsappLink } from "../config/site";

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#tratamientos", label: t("nav.services") },
    { href: "#proceso", label: t("nav.process") },
    { href: "#nosotros", label: t("nav.about") },
    { href: "#visitanos", label: t("nav.visit") },
  ];

  return (
    <>
      <div className="promo-strip">
        <span>✦ {t("promo.text")}</span>
        <a href={whatsappLink(t("whatsappGiftMessage"))} target="_blank" rel="noreferrer">
          {t("promo.cta")} →
        </a>
      </div>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#inicio" className="logo" onClick={() => setOpen(false)}>
            <span className="logo-mark">Shalva</span>
            <span className="logo-sub">Skin Studio</span>
          </a>

          <button
            type="button"
            className={`hamburger ${open ? "open" : ""}`}
            aria-label={t("nav.menu")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`main-nav ${open ? "open" : ""}`}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <LanguageSwitcher />
            <a
              className="btn btn-primary btn-sm"
              href={whatsappLink(t("whatsappMessage"))}
              target="_blank"
              rel="noreferrer"
            >
              {t("nav.book")}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
