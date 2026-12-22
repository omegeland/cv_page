import { useMediaQuery } from "./mediaQuery";

/** `false` on the server, before hydration, and while reduced motion is on. */
export function useMotionOk() {
  return useMediaQuery("(prefers-reduced-motion: no-preference)");
}
