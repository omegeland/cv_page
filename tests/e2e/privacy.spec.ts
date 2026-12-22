import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { htmlFiles } from "./export";

// Scan the entire response including links, metadata and serialized page data.
const email = /\bmailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i;
const phonePatterns = [
  /\btel:/i,
  /(?:\+|\b00)\d{1,3}(?:[\s().-]*\d){7,12}\b/,
  // Norwegian numbers are commonly written as four pairs or as 3-2-3.
  /\b(?:\d{8}|(?:\d{2}[\s.-]){3}\d{2})\b/,
  /\b\d{3}[\s.-]\d{2}[\s.-]\d{3}\b/,
  /\b\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/,
];

test("built HTML contains no email addresses or phone numbers", () => {
  expect(htmlFiles.length).toBeGreaterThan(0);
  for (const file of htmlFiles) {
    // SVG path data (skill icons) is long digit runs that look like phone numbers.
    // It is split across script chunks, so drop long runs of path syntax instead.
    const html = readFileSync("out/" + file, "utf8").replace(
      /[MmLlHhVvCcSsQqTtAaZz\d.,\s-]{60,}/g,
      " ",
    );
    // Keep any leaked contact details out of the CI log.
    expect.soft(email.test(html), `email address in ${file}`).toBe(false);
    const hasPhone = phonePatterns.some((pattern) => pattern.test(html));
    expect.soft(hasPhone, `phone number in ${file}`).toBe(false);
  }
});
