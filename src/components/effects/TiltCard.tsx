"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { useMotionOk } from "@/lib/motion/useMotionOk";
import { usePointerFine } from "@/lib/motion/usePointerFine";

/** Pointer position inside `rect` as -1..1 per axis, `rx` flipped so a pointer at the top tips the card back. */
export function tiltFraction(
  x: number,
  y: number,
  rect: { left: number; top: number; width: number; height: number },
) {
  const clamp = (n: number) => Math.max(-1, Math.min(1, n));
  return {
    rx: -clamp(((y - rect.top) / rect.height) * 2 - 1),
    ry: clamp(((x - rect.left) / rect.width) * 2 - 1),
  };
}

/**
 * Writes `--rx`/`--ry` (unitless, -1..1) for the 3D tilt in projects.css.
 * Inert (no attribute, no handlers) for touch and reduced motion.
 */
export function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const pointerFine = usePointerFine();
  const on = motionOk && pointerFine;

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current!;
    const { rx, ry } = tiltFraction(
      event.clientX,
      event.clientY,
      el.getBoundingClientRect(),
    );
    el.dataset.hover = "";
    el.style.setProperty("--rx", rx.toFixed(3));
    el.style.setProperty("--ry", ry.toFixed(3));
  };
  const leave = () => {
    const el = ref.current!;
    delete el.dataset.hover;
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
  };

  return (
    <div
      ref={ref}
      data-tilt={on ? "" : undefined}
      onPointerMove={on ? move : undefined}
      onPointerLeave={on ? leave : undefined}
    >
      {children}
    </div>
  );
}
