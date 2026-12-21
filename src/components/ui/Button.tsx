import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "./cx";

const variants = {
  primary:
    "border-accent bg-accent text-on-accent shadow-button hover:shadow-card-hover",
  secondary: "border-border bg-surface text-text hover:text-accent",
};

type Variant = keyof typeof variants;

/** For styling another element as a button, such as an `ExternalLink`. */
export function buttonClass(variant: Variant = "primary", className?: string) {
  return cx(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill border px-6 py-3 text-[0.9375rem] font-semibold transition-[color,box-shadow]",
    variants[variant],
    className,
  );
}

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button
      type={type}
      className={buttonClass(variant, className)}
      {...props}
    />
  );
}

/** Internal routes and downloads; `next/link` applies `basePath`. */
export function LinkButton({
  variant,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      // A file has no route data to prefetch.
      prefetch={props.download === undefined ? null : false}
      className={buttonClass(variant, className)}
      {...props}
    />
  );
}
