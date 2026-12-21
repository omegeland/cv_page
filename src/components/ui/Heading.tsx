import type { ComponentProps } from "react";
import { cx } from "./cx";

const sizes = {
  hero: "text-hero font-bold",
  "2xl": "text-2xl font-semibold",
  lg: "text-lg font-semibold",
};

const defaultSize = { 1: "hero", 2: "2xl", 3: "lg", 4: "lg" } as const;

type HeadingProps = ComponentProps<"h2"> & {
  level: 1 | 2 | 3 | 4;
  /** Visual size, when it should differ from the heading level. */
  size?: keyof typeof sizes;
};

export function Heading({ level, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cx("font-head", sizes[size ?? defaultSize[level]], className)}
      {...props}
    />
  );
}
