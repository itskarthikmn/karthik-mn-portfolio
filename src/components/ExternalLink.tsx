import type { ReactNode } from "react";
import { ExternalIcon } from "./Icons";

interface Props {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}

/** Opens in a new tab safely and tells screen-reader users that it does. */
export function ExternalLink({ href, children, className, icon = true }: Props) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      {icon && <ExternalIcon className="ext-icon" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
