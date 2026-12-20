import { expect, test } from "vitest";
import config from "../next.config";

test("builds static pages without the image server", () => {
  expect(config.output).toBe("export");
  expect(config.images?.unoptimized).toBe(true);
});
