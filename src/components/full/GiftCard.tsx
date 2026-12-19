import { useTranslation } from "react-i18next";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./full.css";

export default function GiftCard() {
  const { t } = useTranslation();
  return (
    <section className="gift">
      <div className="container gift-inner">
        <div>
          <h2>{t("full.gift.title")}</h2>
          <p>{t("full.gift.text")}</p>
        </div>
        <WhatsAppLink message={t("full.gift.message")} className="btn btn-light">
          {t("full.gift.cta")}
        </WhatsAppLink>
      </div>
    </section>
  );
}
