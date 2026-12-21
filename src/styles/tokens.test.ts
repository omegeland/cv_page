import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

function theme(name: "dark" | "light") {
  const body = css.match(
    new RegExp(`\\[data-theme="${name}"\\] \\{([^}]*)\\}`),
  )![1];
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]),
  );
}

type Rgb = number[];

const hex = (value: string): Rgb =>
  [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The page glow at full strength over the background: the worst case. */
function glowed(tokens: Record<string, string>) {
  const [r, g, b, a] = tokens.glow.match(/[\d.]+/g)!.map(Number);
  return hex(tokens.bg).map((c, i) => c + ([r, g, b][i] - c) * a);
}

const pairs: [fg: string, bg: string, min: number][] = [
  ["text", "bg", 4.5],
  ["text", "surface", 4.5],
  ["muted", "bg", 4.5],
  ["muted", "surface", 4.5],
  ["accent", "bg", 4.5],
  ["accent", "surface", 4.5],
  ["on-accent", "accent", 4.5],
  ["accent-2", "bg", 3],
  ["text", "glow", 4.5],
  ["muted", "glow", 4.5],
  ["accent", "glow", 4.5],
  ["accent-2", "glow", 3],
];

describe.each(["dark", "light"] as const)("%s theme", (name) => {
  const tokens = theme(name);

  it.each(pairs)("%s on %s reaches %s:1", (fg, bg, min) => {
    const behind = bg === "glow" ? glowed(tokens) : hex(tokens[bg]);
    expect(ratio(hex(tokens[fg]), behind)).toBeGreaterThanOrEqual(min);
  });
});

it("defines the same tokens in both themes", () => {
  expect(Object.keys(theme("light"))).toEqual(Object.keys(theme("dark")));
});
