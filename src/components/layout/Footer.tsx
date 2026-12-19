import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import { FOOTER_ID } from "../../config/sections";
import Anchor from "../ui/Anchor";
import Logo from "../ui/Logo";
import WhatsAppLink from "../ui/WhatsAppLink";
import NavLinks from "./NavLinks";
import "./Footer.css";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer id={FOOTER_ID} className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo variant="light" lazy />
          <p className="footer-tagline">{t("footer.tagline")}</p>
          <p>{t("footer.location")}</p>
        </div>
        <nav>
          <NavLinks />
        </nav>
        <div>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
          {SITE.links.instagram && <Anchor href={SITE.links.instagram}>Instagram</Anchor>}
          {SITE.links.email && <Anchor href={SITE.links.email} className="footer-email">{SITE.email}</Anchor>}
        </div>
      </div>
      <div className="container footer-bottom" suppressHydrationWarning>
        © {new Date().getFullYear()} {SITE.name}. {t("footer.rights")}
      </div>
    </footer>
  );
}
