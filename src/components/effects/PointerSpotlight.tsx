"use client";

import { useEffect } from "react";
import { useMotionOk } from "@/lib/motion/useMotionOk";
import { usePointerFine } from "@/lib/motion/usePointerFine";
import { attachSpotlight } from "./attachSpotlight";

/** Renders nothing; drives the CSS in styles/effects/spotlight.css. */
export function PointerSpotlight() {
  const motionOk = useMotionOk();
  const pointerFine = usePointerFine();
  const on = motionOk && pointerFine;
  useEffect(() => (on ? attachSpotlight(document) : undefined), [on]);
  return null;
}
