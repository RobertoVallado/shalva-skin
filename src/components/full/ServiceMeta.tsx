import { useTranslation } from "react-i18next";
import type { ServiceId } from "../../data/services";
import { SERVICE_PRICES } from "./data";
import "./full.css";

/** Tag and price shown on treatment cards in the full version. */
export default function ServiceMeta({ id }: { id: ServiceId }) {
  const { t } = useTranslation();
  return (
    <div className="service-meta">
      <span className="service-tag label">{t(`full.serviceTags.${id}`)}</span>
      <span className="service-price">${SERVICE_PRICES[id]} MXN</span>
    </div>
  );
}
