import type { PaletteAction } from "./types";

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("æ", "ae")
    .replaceAll("ø", "o");
}

function rank(value: string, query: string) {
  const text = fold(value);
  if (text.startsWith(query)) return 0;
  let index = text.indexOf(query);
  if (index < 0) return Infinity;
  while (index >= 0) {
    if (!/[\p{L}\p{N}]/u.test(text[index - 1])) return 1;
    index = text.indexOf(query, index + 1);
  }
  return 2;
}

export function searchActions(
  actions: PaletteAction[],
  query: string,
): PaletteAction[] {
  const term = fold(query.trim());
  if (!term) return actions;

  return actions
    .map((action) => ({
      action,
      score: Math.min(
        ...[action.label, ...action.keywords].map((value) => rank(value, term)),
      ),
    }))
    .filter(({ score }) => score !== Infinity)
    .sort((a, b) => a.score - b.score)
    .map(({ action }) => action);
}

// Keep separate runs of the same group when a different group ranks in between.
export function groupResults(results: PaletteAction[]) {
  const groups: { name: string; start: number; items: PaletteAction[] }[] = [];
  results.forEach((action, index) => {
    const last = groups.at(-1);
    if (last?.name === action.group) last.items.push(action);
    else groups.push({ name: action.group, start: index, items: [action] });
  });
  return groups;
}

export function nextIndex(key: string, current: number, count: number) {
  if (!count) return;
  switch (key) {
    case "ArrowDown":
      return (current + 1) % count;
    case "ArrowUp":
      return (current + count - 1) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
  }
}
