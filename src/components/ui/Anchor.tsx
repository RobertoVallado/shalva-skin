import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** <a> that opens absolute http(s) links in a new tab safely. */
export default function Anchor({ href, ...rest }: Props) {
  const external = /^https?:\/\//.test(href);
  return <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...rest} />;
}
