/**
 * One passive pointermove listener for the whole page (no per-card listeners).
 * Writes --mx/--my in viewport px on <html> and, relative to its own box, on
 * the [data-spotlight] card under the pointer. Returns a cleanup function.
 */
export function attachSpotlight(doc: Document) {
  const root = doc.documentElement;
  let x = 0;
  let y = 0;
  let target: Element | null = null;
  let frame = 0;

  const paint = () => {
    frame = 0;
    root.style.setProperty("--mx", `${x}px`);
    root.style.setProperty("--my", `${y}px`);
    const card = target?.closest?.<HTMLElement>("[data-spotlight]");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${x - box.left}px`);
    card.style.setProperty("--my", `${y - box.top}px`);
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    x = event.clientX;
    y = event.clientY;
    target = event.target as Element | null;
    root.dataset.pointer = "";
    frame ||= requestAnimationFrame(paint);
  };
  const leave = () => delete root.dataset.pointer;

  doc.addEventListener("pointermove", move, { passive: true });
  root.addEventListener("pointerleave", leave);
  return () => {
    doc.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
    cancelAnimationFrame(frame);
    leave();
  };
}
