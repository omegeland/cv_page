/**
 * Fallback for browsers without scroll-driven animations: sets `data-in` on
 * the element once it nears the viewport. Returns a cleanup function.
 */
export function revealOnView(el: HTMLElement) {
  if (
    typeof IntersectionObserver === "undefined" ||
    CSS.supports("animation-timeline", "view()")
  ) {
    el.dataset.in = "";
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      el.dataset.in = "";
      observer.disconnect();
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  observer.observe(el);
  return () => observer.disconnect();
}
