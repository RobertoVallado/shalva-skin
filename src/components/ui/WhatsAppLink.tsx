import type { AnchorHTMLAttributes } from "react";
import { useTranslation } from "react-i18next";
import { SITE } from "../../config/site";
import Anchor from "./Anchor";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Pre-filled message; defaults to the localized booking message. */
  message?: string;
};

/** Opens WhatsApp with a pre-filled message. */
export default function WhatsAppLink({ message, ...rest }: Props) {
  const { t } = useTranslation();
  return <Anchor href={SITE.links.whatsapp(message ?? t("whatsapp.message"))} {...rest} />;
}
