"use client";

import { focusTarget } from "./helpers";

export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#content"
      className="sr-only rounded-pill bg-accent text-sm font-medium text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:px-4 focus:py-2"
      onClick={(event) => {
        event.preventDefault();
        // Scroll as well as focus; `focusTarget` alone does not scroll.
        document.getElementById("content")?.scrollIntoView();
        focusTarget("content");
      }}
    >
      {label}
    </a>
  );
}
