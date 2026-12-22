import { afterEach, expect, it, vi } from "vitest";
import { attachSpotlight } from "./attachSpotlight";

function setup() {
  const props = (): Record<string, string> => {
    const map: Record<string, string> = {};
    return Object.assign(map, {
      setProperty: (k: string, v: string) => void (map[k] = v),
    });
  };
  const root = Object.assign(new EventTarget(), {
    dataset: {} as Record<string, string>,
    style: props(),
  });
  const doc = Object.assign(new EventTarget(), { documentElement: root });
  const card = {
    style: props(),
    getBoundingClientRect: () => ({ left: 100, top: 50 }),
  };
  const target = { closest: () => card };
  const queue: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) =>
    queue.push(cb),
  );
  vi.stubGlobal("cancelAnimationFrame", () => queue.splice(0));
  const move = (init: object) => {
    const event = new Event("pointermove");
    for (const [key, value] of Object.entries(init))
      Object.defineProperty(event, key, { value });
    doc.dispatchEvent(event);
  };
  const cleanup = attachSpotlight(doc as unknown as Document);
  return { root, card, target, queue, move, cleanup, doc };
}

afterEach(() => vi.unstubAllGlobals());

it("sets page and card coordinates once per frame and flags the pointer", () => {
  const { root, card, target, queue, move } = setup();
  move({ clientX: 10, clientY: 20, pointerType: "mouse", target });
  move({ clientX: 150, clientY: 80, pointerType: "mouse", target });
  expect(root.dataset).toHaveProperty("pointer");
  expect(queue).toHaveLength(1);
  queue[0](0);
  expect(root.style["--mx"]).toBe("150px");
  expect(card.style["--mx"]).toBe("50px");
  expect(card.style["--my"]).toBe("30px");
});

it("ignores touch, clears on leave, and detaches on cleanup", () => {
  const { root, queue, target, move, cleanup } = setup();
  move({ clientX: 1, clientY: 1, pointerType: "touch", target });
  expect(queue).toHaveLength(0);
  move({ clientX: 1, clientY: 1, pointerType: "mouse", target });
  root.dispatchEvent(new Event("pointerleave"));
  expect(root.dataset).not.toHaveProperty("pointer");
  cleanup();
  move({ clientX: 2, clientY: 2, pointerType: "mouse", target });
  expect(root.dataset).not.toHaveProperty("pointer");
});
