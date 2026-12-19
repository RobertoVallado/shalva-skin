import { useTranslation } from "react-i18next";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./full.css";

export default function PromoStrip() {
  const { t } = useTranslation();
  return (
    <div className="promo-strip">
      <span>✦ {t("full.promo.text")}</span>
      <WhatsAppLink message={t("full.gift.message")}>{t("full.promo.cta")} →</WhatsAppLink>
    </div>
  );
}
