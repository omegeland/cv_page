// Keep filesystem access out of client imports of the locale helpers.
export { getUi as getDictionary } from "@/lib/content";
export type { Dictionary } from "@/lib/content";
