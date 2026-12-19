import { SITE } from "../../config/site";
import { sectionHref } from "../../config/sections";
import emblem from "../../assets/brand/emblem.svg";
import emblemLight from "../../assets/brand/emblem-light.svg";
import wordmark from "../../assets/brand/wordmark.svg";
import wordmarkLight from "../../assets/brand/wordmark-light.svg";
import "./Logo.css";

// Traced from the official logo (vector, sage + gold). Intrinsic sizes from each viewBox.
const ART = {
  dark: { emblem, wordmark },
  light: { emblem: emblemLight, wordmark: wordmarkLight },
};

type Props = { variant?: keyof typeof ART; lazy?: boolean; onClick?: () => void };

export default function Logo({ variant = "dark", lazy = false, onClick }: Props) {
  const art = ART[variant];
  const loading = lazy ? "lazy" : undefined;
  return (
    <a href={sectionHref("home")} className="logo" onClick={onClick} aria-label={SITE.name}>
      <img className="logo-emblem" src={art.emblem} width={1116} height={1080} alt="" loading={loading} />
      <img className="logo-wordmark" src={art.wordmark} width={2040} height={720} alt="" loading={loading} />
    </a>
  );
}
