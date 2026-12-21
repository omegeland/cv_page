import type { ComponentProps } from "react";
import { VisuallyHidden } from "./VisuallyHidden";

type ExternalLinkProps = Omit<ComponentProps<"a">, "target" | "rel"> & {
  href: string;
  /** Localised screen-reader hint, such as "opens in a new tab". */
  newTabLabel: string;
};

export function ExternalLink({
  newTabLabel,
  className = "text-accent underline underline-offset-4",
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
      <VisuallyHidden> ({newTabLabel})</VisuallyHidden>
    </a>
  );
}
