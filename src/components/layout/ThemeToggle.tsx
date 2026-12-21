"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const isLight = () => document.documentElement.dataset.theme === "light";

/** A toggle button: fixed name, state in `aria-pressed`. */
export function ThemeToggle({ label }: { label: string }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  return (
    <button
      type="button"
      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-pill text-muted transition-colors hover:text-text"
      aria-label={label}
      aria-pressed={light}
      onClick={() => {
        const theme = isLight() ? "dark" : "light";
        // The switch is instant (decision.md), so hold transitions off for it.
        const still = document.createElement("style");
        still.textContent = "*,::before,::after{transition:none!important}";
        document.head.append(still);
        document.documentElement.dataset.theme = theme;
        void document.body.offsetHeight; // apply the colours before restoring
        still.remove();
        try {
          localStorage.setItem("theme", theme);
        } catch {
          // Storage can be blocked; the choice then lasts for this page only.
        }
      }}
    >
      {/* CSS picks the icon, so it is right before hydration. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 fill-none stroke-current stroke-2 in-data-[theme=light]:hidden"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="hidden size-5 fill-none stroke-current stroke-2 in-data-[theme=light]:block"
      >
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
