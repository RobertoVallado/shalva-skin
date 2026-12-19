import type { ReactNode } from "react";
import { SECTION_IDS, type SectionKey } from "../../config/sections";

type Props = {
  anchor?: SectionKey;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
};

/** Page section with optional nav anchor and a centered container. */
export default function Section({ anchor, className = "", innerClassName = "", children }: Props) {
  return (
    <section id={anchor && SECTION_IDS[anchor]} className={`section ${className}`}>
      <div className={`container ${innerClassName}`}>{children}</div>
    </section>
  );
}
