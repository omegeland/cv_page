import type { ComponentProps } from "react";
import { cx } from "./cx";

type CardProps = ComponentProps<"div"> & {
  /** Hover lift and glow, for a card wrapped in a link. */
  interactive?: boolean;
};

/** No padding, so a cover image can run to the edges. */
export function Card({ interactive, className, ...props }: CardProps) {
  return (
    <div
      data-spotlight=""
      className={cx(
        "card overflow-hidden rounded-card border border-border bg-surface",
        interactive &&
          "transition-[translate,box-shadow] duration-base ease-out hover:shadow-card-hover motion-safe:hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}
