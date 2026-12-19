import { useTranslation } from "react-i18next";
import WhatsAppLink from "../ui/WhatsAppLink";
import "./GiftCard.css";

export default function GiftCard() {
  const { t } = useTranslation();
  return (
    <section className="gift">
      <div className="container gift-inner">
        <div>
          <h2>{t("gift.title")}</h2>
          <p>{t("gift.text")}</p>
        </div>
        <WhatsAppLink intent="gift" className="btn btn-light">
          {t("gift.cta")}
        </WhatsAppLink>
      </div>
    </section>
  );
}
