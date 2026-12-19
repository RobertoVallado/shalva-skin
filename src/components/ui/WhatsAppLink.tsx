import type { AnchorHTMLAttributes } from "react";
import Anchor from "./Anchor";
import { useWhatsAppHref, type WhatsAppIntent } from "../../hooks/useWhatsAppHref";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  intent?: WhatsAppIntent;
  service?: string;
};

export default function WhatsAppLink({ intent = "booking", service, ...rest }: Props) {
  const href = useWhatsAppHref()(intent, service);
  return <Anchor href={href} {...rest} />;
}
