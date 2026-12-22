import { useSyncExternalStore } from "react";

export function subscribeToQuery(query: string, notify: () => void) {
  const list = window.matchMedia(query);
  list.addEventListener("change", notify);
  return () => list.removeEventListener("change", notify);
}

/** `true` while the query matches. `false` on the server and before hydration. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => subscribeToQuery(query, notify),
    () => window.matchMedia(query).matches,
    () => false,
  );
}
