import type { ComponentProps } from "react";
import { cx } from "./cx";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx("mx-auto w-full max-w-content px-6", className)}
      {...props}
    />
  );
}
