"use client";

import { useSyncExternalStore } from "react";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";

// The platform stays fixed for the lifetime of the page.
const subscribe = () => () => {};
const shortcut = () =>
  /Mac|iPhone|iPad|iPod/.test(navigator.platform) ? "⌘K" : "Ctrl K";

export function PaletteButton({ label }: { label: string }) {
  const hint = useSyncExternalStore(subscribe, shortcut, () => "K");

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+k Meta+k"
      className="hidden size-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-pill text-muted in-[.js-motion]:inline-flex motion-safe:transition-colors hover:text-text lg:h-9 lg:w-20"
      onClick={() => window.dispatchEvent(new CustomEvent("palette:open"))}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-2"
      >
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" strokeLinecap="round" />
      </svg>
      <VisuallyHidden>{label}</VisuallyHidden>
      <kbd className="hidden font-mono text-xs lg:inline">{hint}</kbd>
    </button>
  );
}
