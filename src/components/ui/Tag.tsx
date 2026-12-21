import type { ComponentProps } from "react";
import { cx } from "./cx";

export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cx(
        "inline-block rounded-pill border border-border bg-bg px-2.5 py-0.5 font-mono text-xs text-muted",
        className,
      )}
      {...props}
    />
  );
}
