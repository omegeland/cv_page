import type { Locale } from "@/site.config";

/** Runs before paint. `pageshow` re-applies the choice after a bfcache restore. */
export const themeScript = `(function(){function a(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}}document.documentElement.classList.add("js-motion");a();addEventListener("pageshow",a)})()`;

/** The same page in another locale. `pathname` starts with `/{from}`. */
export function swapLocale(pathname: string, from: Locale, to: Locale) {
  return `/${to}${pathname.slice(from.length + 1)}`;
}

/**
 * Moves keyboard focus to an in-page target, if it is on this page.
 * Native `#hash` links would do this, but the Next router ignores the history
 * entries they create, which breaks Back after a client-side navigation.
 */
export function focusTarget(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}
