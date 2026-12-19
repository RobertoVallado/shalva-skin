import { useTranslation } from "react-i18next";
import { SITE } from "../config/site";

export type WhatsAppIntent = "booking" | "gift";

/** Returns a builder for wa.me links with a pre-filled, localized message. */
export function useWhatsAppHref() {
  const { t } = useTranslation();

  return (intent: WhatsAppIntent, service?: string) => {
    const message = service
      ? t("whatsapp.service", { service })
      : intent === "gift"
        ? t("whatsapp.gift")
        : t("whatsapp.booking");
    return SITE.links.whatsapp(message);
  };
}
