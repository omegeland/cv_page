import { expect, test } from "vitest";
import {
  dateSchema,
  experienceSchema,
  profileSchema,
  uiSchema,
} from "./schemas";
import { getProfile, getUi } from "@/lib/content";

test.each(["2025-00", "2025-13", "25", "2025-3", "2025-02-03"])(
  "rejects invalid partial date %s",
  (date) => {
    expect(dateSchema.safeParse(date).success).toBe(false);
  },
);

test("a timeline entry can be ongoing or have a future end", () => {
  const entry = {
    organisation: "Example",
    role: "Sample",
    start: "2025-08",
    bullets: [],
  };
  expect(experienceSchema.parse([entry, { ...entry, end: "2099" }])).toEqual([
    entry,
    { ...entry, end: "2099" },
  ]);
});

test("profile requires alt text and rejects extra contact fields", () => {
  const profile = getProfile("no");
  expect(() =>
    profileSchema.parse({ ...profile, photo: { ...profile.photo, alt: " " } }),
  ).toThrow();
  expect(() =>
    profileSchema.parse({
      ...profile,
      links: { ...profile.links, phone: "placeholder" },
    }),
  ).toThrow();
});

test("every shared string is required", () => {
  expect(() => uiSchema.parse({ ...getUi("en"), present: undefined })).toThrow(
    /present/,
  );
});
