import { describe, expect, it } from "vitest";
import { groupResults, nextIndex, searchActions } from "./search";
import type { PaletteAction } from "./types";

function action(label: string, ...keywords: string[]): PaletteAction {
  return { id: label, label, keywords, group: "Menu", kind: "link", href: "/" };
}

describe("searchActions", () => {
  const actions = [
    action("Unskilled"),
    action("My skills"),
    action("Skills"),
    action("Experience", "skills"),
    action("Other"),
  ];

  it("preserves the supplied order for empty or whitespace queries", () => {
    expect(searchActions(actions, "")).toEqual(actions);
    expect(searchActions(actions, "   ")).toEqual(actions);
  });

  it("ranks the best label or keyword match, preserving ties and the input", () => {
    const original = [...actions];
    expect(searchActions(actions, "  SKILL ")).toEqual([
      actions[2],
      actions[3],
      actions[1],
      actions[0],
    ]);
    expect(actions).toEqual(original);
  });

  it("finds a later word prefix after punctuation, even for a phrase", () => {
    const phrase = action("Workshop notes");
    const repeated = action("Workshop notes / shop notes");
    expect(searchActions([phrase, repeated], "shop notes")).toEqual([
      repeated,
      phrase,
    ]);
  });

  it("folds Norwegian letters, accents and decomposed marks on both sides", () => {
    const item = action("LÆR Å SØKE", "résumé");
    expect(searchActions([item], "laer a soke")).toEqual([item]);
    expect(searchActions([item], "resume")).toEqual([item]);
    const plain = action("Menu", "blabaer");
    expect(searchActions([plain], "BLA\u030ABÆR")).toEqual([plain]);
  });

  it("treats punctuation literally and excludes unmatched results", () => {
    expect(searchActions(actions, ".*")).toEqual([]);
  });
});

it("groups consecutive results without changing ranked keyboard positions", () => {
  const results = [
    action("A"),
    action("B"),
    { ...action("C"), group: "Projects" },
    action("D"),
  ];
  const groups = groupResults(results);
  expect(groups.map(({ start }) => start)).toEqual([0, 2, 3]);
  expect(groups.flatMap(({ items }) => items)).toEqual(results);
});

describe("nextIndex", () => {
  it.each([
    ["ArrowDown", 0, 1],
    ["ArrowDown", 2, 0],
    ["ArrowUp", 1, 0],
    ["ArrowUp", 0, 2],
    ["Home", 1, 0],
    ["End", 1, 2],
  ] as const)("moves %s from %i to %i", (key, current, expected) => {
    expect(nextIndex(key, current, 3)).toBe(expected);
  });

  it("handles a single option, empty lists and unrelated keys", () => {
    expect(nextIndex("ArrowUp", 0, 1)).toBe(0);
    expect(nextIndex("End", 0, 0)).toBeUndefined();
    expect(nextIndex("a", 0, 3)).toBeUndefined();
  });
});
