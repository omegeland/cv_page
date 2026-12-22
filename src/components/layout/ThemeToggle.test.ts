import { afterEach, describe, expect, it, vi } from "vitest";
import { switchTheme } from "./ThemeToggle";

function setup({ vt, motion }: { vt: boolean; motion: boolean }) {
  const dataset: Record<string, string> = {};
  const styles = new Map<string, string>();
  const store = new Map<string, string>();
  const startViewTransition = vi.fn((cb: () => void) => {
    cb();
    return { ready: Promise.resolve(), finished: Promise.resolve() };
  });
  vi.stubGlobal("document", {
    documentElement: {
      dataset,
      style: { setProperty: (k: string, v: string) => styles.set(k, v) },
    },
    head: { append: () => {} },
    body: { offsetHeight: 0 },
    createElement: () => ({ remove: () => {} }),
    ...(vt && { startViewTransition }),
  });
  vi.stubGlobal("matchMedia", () => ({ matches: motion }));
  vi.stubGlobal("innerWidth", 1000);
  vi.stubGlobal("innerHeight", 800);
  vi.stubGlobal("localStorage", {
    setItem: (k: string, v: string) => store.set(k, v),
  });
  return { dataset, styles, store, startViewTransition };
}

afterEach(() => vi.unstubAllGlobals());

describe("switchTheme", () => {
  it("switches at once without the API", () => {
    const { dataset, store, startViewTransition } = setup({
      vt: false,
      motion: true,
    });
    switchTheme("light", 900, 20);
    expect(dataset.theme).toBe("light");
    expect(store.get("theme")).toBe("light");
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it("switches at once under reduced motion", () => {
    const { dataset, store, startViewTransition } = setup({
      vt: true,
      motion: false,
    });
    switchTheme("light", 900, 20);
    expect(dataset.theme).toBe("light");
    expect(store.get("theme")).toBe("light");
    expect(startViewTransition).not.toHaveBeenCalled();
  });

  it("reveals from the button inside the transition", async () => {
    const { dataset, styles, store, startViewTransition } = setup({
      vt: true,
      motion: true,
    });
    switchTheme("light", 900, 20);
    expect(startViewTransition).toHaveBeenCalledOnce();
    expect(dataset.theme).toBe("light");
    expect(store.get("theme")).toBe("light");
    expect(styles.get("--vt-x")).toBe("900px");
    expect(styles.get("--vt-r")).toBe(`${Math.hypot(900, 780)}px`);
    expect(dataset.vt).toBe("theme");
    await Promise.resolve();
    await Promise.resolve();
    expect(dataset.vt).toBeUndefined();
  });

  it("still switches if starting the transition throws", () => {
    const { dataset, startViewTransition } = setup({ vt: true, motion: true });
    startViewTransition.mockImplementationOnce(() => {
      throw new Error("busy");
    });
    switchTheme("dark", 10, 10);
    expect(dataset.theme).toBe("dark");
    expect(dataset.vt).toBeUndefined();
  });
});
