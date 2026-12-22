import { describe, expect, it } from "vitest";
import { pull } from "./Magnetic";

describe("pull", () => {
  it("is zero beyond 80px of the box and at its centre", () => {
    expect(pull(300, 0, 100, 40)).toEqual([0, 0]);
    expect(pull(0, 0, 100, 40)).toEqual([0, 0]);
  });
  it("leans toward the pointer, never more than 8px", () => {
    const [x, y] = pull(60, 0, 100, 40);
    expect(x).toBeGreaterThan(0);
    expect(y).toBe(0);
    const [nx] = pull(-30, 0, 100, 40);
    expect(nx).toBeLessThan(0);
    expect(Math.hypot(...pull(50, 20, 100, 40))).toBeLessThanOrEqual(8);
  });
});
