import type { AnchorHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import Anchor from "./Anchor";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

/** Opens WhatsApp with a localized, pre-filled message. */
export default function WhatsAppLink(props: Props) {
  const { t } = useTranslation();
  return <Anchor href={SITE.links.whatsapp(t("whatsapp.message"))} {...props} />;
}
