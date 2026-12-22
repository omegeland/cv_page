import { useMediaQuery } from "./mediaQuery";

/** `true` only with hover and a fine pointer; `false` on touch and the server. */
export function usePointerFine() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
