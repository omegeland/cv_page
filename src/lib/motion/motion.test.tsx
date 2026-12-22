import { renderToStaticMarkup as render } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { subscribeToQuery } from "./mediaQuery";
import { revealOnView } from "./revealOnView";
import { useMotionOk } from "./useMotionOk";
import { usePointerFine } from "./usePointerFine";

afterEach(() => vi.unstubAllGlobals());

function Probe() {
  return (
    <>
      {String(useMotionOk())}/{String(usePointerFine())}
    </>
  );
}

describe("motion hooks", () => {
  it("are false on the server even if the device matches", () => {
    vi.stubGlobal("window", { matchMedia: () => ({ matches: true }) });
    expect(render(<Probe />)).toBe("false/false");
  });

  it("subscribe to a media query and stop on cleanup", () => {
    const list = { addEventListener: vi.fn(), removeEventListener: vi.fn() };
    const matchMedia = vi.fn(() => list);
    vi.stubGlobal("window", { matchMedia });
    const notify = vi.fn();
    const stop = subscribeToQuery("(hover: hover)", notify);
    expect(matchMedia).toHaveBeenCalledWith("(hover: hover)");
    expect(list.addEventListener).toHaveBeenCalledWith("change", notify);
    stop();
    expect(list.removeEventListener).toHaveBeenCalledWith("change", notify);
  });
});

describe("revealOnView", () => {
  const element = () => ({ dataset: {} as Record<string, string> });

  it("shows at once without scroll-driven animations or an observer", () => {
    vi.stubGlobal("CSS", { supports: () => false });
    const el = element();
    revealOnView(el as unknown as HTMLElement);
    expect(el.dataset).toHaveProperty("in");
  });

  it("waits for the element to intersect, then stops observing", () => {
    let callback: (entries: { isIntersecting: boolean }[]) => void = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal("CSS", { supports: () => false });
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(cb: typeof callback) {
          callback = cb;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    const el = element();
    revealOnView(el as unknown as HTMLElement);
    expect(el.dataset).not.toHaveProperty("in");
    callback([{ isIntersecting: false }]);
    expect(el.dataset).not.toHaveProperty("in");
    callback([{ isIntersecting: true }]);
    expect(el.dataset).toHaveProperty("in");
    expect(disconnect).toHaveBeenCalled();
  });
});
