"use client";

import {
  useEffect,
  useRef,
  type ComponentProps,
  type CSSProperties,
  type ElementType,
} from "react";
import { revealOnView } from "@/lib/motion/revealOnView";

type RevealProps = ComponentProps<"div"> & {
  as?: ElementType;
  /** Extra delay in ms. Only the IntersectionObserver fallback honours it. */
  delay?: number;
  /** Position among siblings; each step adds `--stagger` of delay. */
  stagger?: number;
};

/** Fades and lifts its content in on scroll. Styles: `.reveal` in globals.css. */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  stagger = 0,
  className,
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => revealOnView(ref.current!), []);
  return (
    <Tag
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      style={
        {
          "--reveal-i": Math.min(stagger, 8),
          "--reveal-delay": `${delay}ms`,
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}
