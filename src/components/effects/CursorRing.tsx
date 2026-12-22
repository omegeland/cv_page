"use client";

import { useEffect, useRef } from "react";
import { useMotionOk } from "@/lib/motion/useMotionOk";
import { usePointerFine } from "@/lib/motion/usePointerFine";

const HOT =
  "a, button, [role=button], summary, input, select, textarea, [data-spotlight]";
const LERP = 0.18;

/** Decorative ring that trails a fine pointer. The native cursor stays. */
export function CursorRing() {
  const motionOk = useMotionOk();
  const pointerFine = usePointerFine();
  const on = motionOk && pointerFine;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      raf = 0;
    const tick = () => {
      rx += (x - rx) * LERP;
      ry += (y - ry) * LERP;
      el.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      // Idle once it has caught up; the next move restarts the loop.
      raf = Math.hypot(x - rx, y - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const set = (name: string, value: boolean) =>
      el.toggleAttribute(name, value);
    const hide = () => {
      set("data-show", false);
      set("data-down", false);
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return hide();
      if (!el.hasAttribute("data-show")) {
        rx = e.clientX;
        ry = e.clientY;
        set("data-show", true);
      }
      x = e.clientX;
      y = e.clientY;
      set("data-hot", !!(e.target instanceof Element && e.target.closest(HOT)));
      raf ||= requestAnimationFrame(tick);
    };
    const down = () => set("data-down", true);
    const up = () => set("data-down", false);
    const hidden = () => document.hidden && hide();

    const doc = document.documentElement;
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("pointerup", up, { passive: true });
    document.addEventListener("pointercancel", up, { passive: true });
    document.addEventListener("visibilitychange", hidden);
    doc.addEventListener("pointerleave", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("pointercancel", up);
      document.removeEventListener("visibilitychange", hidden);
      doc.removeEventListener("pointerleave", hide);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={ref} className="cursor-ring" aria-hidden="true">
      <span />
    </div>
  );
}
