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

function apply(theme: string) {
  const root = document.documentElement;
  // The colours swap at once (decision.md), so hold transitions off for it.
  const still = document.createElement("style");
  still.textContent = "*,::before,::after{transition:none!important}";
  document.head.append(still);
  root.dataset.theme = theme;
  void document.body.offsetHeight; // apply the colours before restoring
  still.remove();
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
}

/**
 * Sets the theme. With the View Transitions API and motion allowed, the new
 * theme is revealed as a circle growing from (x, y); otherwise it is instant.
 * The change happens inside the transition callback, which runs even if the
 * transition is skipped.
 */
export function switchTheme(theme: string, x: number, y: number) {
  const root = document.documentElement;
  if (
    !document.startViewTransition ||
    !matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    return apply(theme);
  }
  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty(
    "--vt-r",
    `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`,
  );
  root.dataset.vt = "theme"; // scopes transitions.css to the theme reveal
  let transition;
  try {
    transition = document.startViewTransition(() => apply(theme));
  } catch {
    delete root.dataset.vt;
    return apply(theme);
  }
  transition.ready.catch(() => {}); // a skipped transition rejects `ready`
  void transition.finished.finally(() => delete root.dataset.vt);
}

/** A toggle button: fixed name, state in `aria-pressed`. */
export function ThemeToggle({ label }: { label: string }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);

  return (
    <button
      type="button"
      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-pill text-muted transition-colors hover:text-text"
      aria-label={label}
      aria-pressed={light}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        switchTheme(
          isLight() ? "dark" : "light",
          box.left + box.width / 2,
          box.top + box.height / 2,
        );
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
