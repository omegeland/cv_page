"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionOk } from "@/lib/motion/useMotionOk";
import { usePointerFine } from "@/lib/motion/usePointerFine";

const RADIUS = 80;
const MAX = 8;

/** Lean toward the pointer (dx, dy from the centre) when within RADIUS of the box edge. */
export function pull(dx: number, dy: number, w: number, h: number) {
  const gap = Math.hypot(
    Math.max(Math.abs(dx) - w / 2, 0),
    Math.max(Math.abs(dy) - h / 2, 0),
  );
  const length = Math.hypot(dx, dy);
  if (gap >= RADIUS || length === 0) return [0, 0];
  // Eases in with proximity, and to zero at the exact centre so it never jitters.
  const k = ((1 - gap / RADIUS) * MAX * Math.min(length / 24, 1)) / length;
  return [dx * k, dy * k];
}

/** Wraps a button or link; sets CSS `translate` only, so hover transforms never clash. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionOk = useMotionOk();
  const pointerFine = usePointerFine();
  const on = motionOk && pointerFine;

  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    let frame = 0;
    const set = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.translate = x || y ? `${x}px ${y}px` : "";
      });
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const [x, y] = pull(
        e.clientX - r.left - r.width / 2,
        e.clientY - r.top - r.height / 2,
        r.width,
        r.height,
      );
      set(x, y);
    };
    const reset = () => set(0, 0);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      cancelAnimationFrame(frame);
      el.style.translate = "";
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, [on]);

  return (
    <span ref={ref} className="magnetic inline-flex">
      {children}
    </span>
  );
}
