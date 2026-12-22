import { CursorRing } from "./CursorRing";

// TODO(M3a): spotlight (background and [data-spotlight] cards). Client island if needed;
// gate on useMotionOk() && usePointerFine(). Set --mx/--my on <html> and on the hovered card.
// M3a keeps the <CursorRing /> line; M3b owns CursorRing.tsx.
export function PointerEffects() {
  return <CursorRing />;
}
