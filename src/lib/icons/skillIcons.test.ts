import { expect, it } from "vitest";
import { getSkills } from "@/lib/content";
import { locales } from "@/site.config";
import { brandColours, getSkillIcon } from "./skillIcons";

it.each(locales)(
  "maps every %s skill to a brand or explicit glyph",
  (locale) => {
    for (const { items } of getSkills(locale)) {
      for (const name of items) {
        expect(getSkillIcon(name)?.path, name).toBeTruthy();
      }
    }
  },
);

it("leaves an unmapped skill as plain text", () => {
  expect(getSkillIcon("Unknown skill")).toBeUndefined();
});

it.each([
  ["101010", "var(--accent)", "#101010"],
  ["FAFAFA", "#FAFAFA", "var(--accent)"],
  ["777777", "#777777", "#777777"],
  ["00FF00", "#00FF00", "var(--accent)"],
  ["0000FF", "var(--accent)", "#0000FF"],
])("uses the accent only below 3:1 for %s", (hex, dark, light) => {
  expect(brandColours(hex)).toEqual({ dark, light });
});
