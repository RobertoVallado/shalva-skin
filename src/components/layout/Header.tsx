import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useScrolled } from "../../hooks/useScrolled";
import Icon from "../ui/Icon";
import Logo from "../ui/Logo";
import WhatsAppLink from "../ui/WhatsAppLink";
import LanguageSwitcher from "./LanguageSwitcher";
import NavLinks from "./NavLinks";
import "./Header.css";

const NAV_ID = "main-nav";

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        <Logo onClick={close} />

        <WhatsAppLink className="header-whatsapp" aria-label={t("common.whatsapp")}>
          <Icon name="chat" size={22} />
        </WhatsAppLink>

        <button
          type="button"
          className="hamburger"
          aria-label={t(open ? "header.closeMenu" : "header.openMenu")}
          aria-expanded={open}
          aria-controls={NAV_ID}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id={NAV_ID} className="main-nav" data-open={open}>
          <NavLinks onNavigate={close} />
          <LanguageSwitcher />
          <WhatsAppLink className="btn btn-primary btn-sm">{t("common.book")}</WhatsAppLink>
        </nav>
      </div>
    </header>
  );
}
