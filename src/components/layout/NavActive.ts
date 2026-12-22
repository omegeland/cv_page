export function observeNavSections(setActive: (id?: string) => void) {
  if (typeof IntersectionObserver === "undefined") return;

  // Include unlinked sections so the hero and intro never select a link
  // just because the next section peeks into a tall viewport.
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const footer = document.querySelector("body > footer");
  const visible = new Set<Element>();
  // Allow for fractional pixels at the bottom. A glimpse of the footer
  // on a tall screen should not override a jump to Projects.
  const footerThreshold = 0.98;
  let atEnd = false;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (target === footer) atEnd = intersectionRatio >= footerThreshold;
        else if (isIntersecting) visible.add(target);
        else visible.delete(target);
      }

      // Contact is too short to reach the header before scrolling stops.
      const current = atEnd
        ? sections.at(-1)
        : sections.find((section) => visible.has(section));
      setActive(current?.id);
    },
    // Just below the sticky header and the sections' scroll-mt-20 offset.
    { rootMargin: "-104px 0px 0px", threshold: [0, footerThreshold] },
  );
  for (const section of sections) observer.observe(section);
  if (footer) observer.observe(footer);
  return () => observer.disconnect();
}
