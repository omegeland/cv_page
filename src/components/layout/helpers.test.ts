import { describe, expect, it } from "vitest";
import { swapLocale, themeScript } from "./helpers";

const classes: string[] = [];

function run(stored: string | null | Error) {
  const root = {
    dataset: { theme: "dark" },
    classList: { add: (name: string) => classes.push(name) },
  };
  const storage = {
    getItem() {
      if (stored instanceof Error) throw stored;
      return stored;
    },
  };
  new Function("document", "localStorage", "addEventListener", themeScript)(
    { documentElement: root },
    storage,
    () => {},
  );
  return root.dataset.theme;
}

describe("themeScript", () => {
  it("applies only a valid stored theme", () => {
    expect(run("light")).toBe("light");
    expect(run("purple")).toBe("dark");
    expect(run(null)).toBe("dark");
    expect(run(new Error("storage blocked"))).toBe("dark");
  });

  it("flags JS before paint, even when storage is blocked", () => {
    classes.length = 0;
    run(new Error("storage blocked"));
    expect(classes).toEqual(["js-motion"]);
  });
});

describe("swapLocale", () => {
  it("keeps the rest of the path", () => {
    expect(swapLocale("/no", "no", "en")).toBe("/en");
    expect(swapLocale("/en/projects/no-code", "en", "no")).toBe(
      "/no/projects/no-code",
    );
  });
});
