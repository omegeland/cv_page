import type { ComponentProps } from "react";
import { cx } from "./cx";

const sizes = {
  meta: "max-w-[65ch] text-meta",
  sm: "max-w-[65ch] text-sm",
  base: "max-w-[65ch] text-base",
  lg: "max-w-[54ch] text-lg",
};

type TextProps = ComponentProps<"p"> & {
  size?: keyof typeof sizes;
  muted?: boolean;
};

export function Text({ size = "base", muted, className, ...props }: TextProps) {
  return (
    <p
      className={cx(sizes[size], muted && "text-muted", className)}
      {...props}
    />
  );
}
