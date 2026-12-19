import { useTranslation } from "react-i18next";
import WhatsAppLink from "../ui/WhatsAppLink";

export default function PromoStrip() {
  const { t } = useTranslation();
  return (
    <div className="promo-strip">
      <span className="star">{t("promo.text")}</span>
      <WhatsAppLink intent="gift">{t("promo.cta")} →</WhatsAppLink>
    </div>
  );
}
