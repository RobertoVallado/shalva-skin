import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import Anchor from "../ui/Anchor";
import Logo from "../ui/Logo";
import WhatsAppLink from "../ui/WhatsAppLink";
import NavLinks from "./NavLinks";
import "./Footer.css";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo variant="light" />
          <p className="footer-tagline">{t("footer.tagline")}</p>
          <p>{t("footer.location")}</p>
        </div>
        <nav>
          <h4 className="label">{t("footer.explore")}</h4>
          <NavLinks />
        </nav>
        <div>
          <h4 className="label">{t("footer.follow")}</h4>
          <Anchor href={SITE.links.instagram}>Instagram</Anchor>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
          <Anchor href={SITE.links.email}>{SITE.email}</Anchor>
        </div>
      </div>
      <div className="container footer-bottom" suppressHydrationWarning>
        © {new Date().getFullYear()} {SITE.name}. {t("footer.rights")}
      </div>
    </footer>
  );
}
