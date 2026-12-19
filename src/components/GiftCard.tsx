import { useTranslation } from "react-i18next";
import { whatsappLink } from "../config/site";

export default function GiftCard() {
  const { t } = useTranslation();
  return (
    <section className="gift">
      <div className="container gift-inner">
        <div>
          <h2>{t("gift.title")}</h2>
          <p>{t("gift.text")}</p>
        </div>
        <a className="btn btn-light" href={whatsappLink(t("whatsappGiftMessage"))} target="_blank" rel="noreferrer">
          {t("gift.cta")}
        </a>
      </div>
    </section>
  );
}
