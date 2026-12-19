import { useTranslation } from "react-i18next";
import { NAV_SECTIONS, sectionHref } from "../../config/sections";

/** Section links shared by the header and footer navs. */
export default function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useTranslation();
  return NAV_SECTIONS.map((key) => (
    <a key={key} href={sectionHref(key)} onClick={onNavigate}>
      {t(`sections.${key}`)}
    </a>
  ));
}
