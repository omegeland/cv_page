import { afterEach, expect, it, vi } from "vitest";
import { observeNavSections } from "./NavActive";

afterEach(() => vi.unstubAllGlobals());

it("tracks the first visible section in page order and gives Contact priority at the end", () => {
  const intro = { id: "about" };
  const work = { id: "experience" };
  const skills = { id: "skills" };
  const projects = { id: "projects" };
  const contact = { id: "contact" };
  const footer = { id: "" };
  const sections = [intro, work, skills, projects, contact];
  vi.stubGlobal("document", {
    querySelectorAll: () => sections,
    querySelector: () => footer,
  });

  const observe = vi.fn();
  const disconnect = vi.fn();
  type Entry = {
    target: { id: string };
    isIntersecting: boolean;
    intersectionRatio: number;
  };
  let notify!: (entries: Entry[]) => void;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof notify) {
        notify = callback;
      }
      observe = observe;
      disconnect = disconnect;
    },
  );

  const setActive = vi.fn();
  const cleanup = observeNavSections(setActive);
  expect(observe.mock.calls.flat()).toEqual([...sections, footer]);

  const entry = (target: Entry["target"], intersectionRatio: number) => ({
    target,
    intersectionRatio,
    isIntersecting: intersectionRatio > 0,
  });
  const enter = (target: Entry["target"]) => entry(target, 1);
  const leave = (target: Entry["target"]) => entry(target, 0);
  notify([enter(work), enter(intro)]);
  expect(setActive).toHaveBeenLastCalledWith("about");
  notify([leave(intro)]);
  expect(setActive).toHaveBeenLastCalledWith("experience");

  // An anchor jump skips Skills. Entries only describe what changed.
  notify([enter(contact), leave(work), enter(projects)]);
  expect(setActive).toHaveBeenLastCalledWith("projects");
  notify([entry(footer, 0.25)]);
  expect(setActive).toHaveBeenLastCalledWith("projects");
  notify([entry(footer, 0.995)]);
  expect(setActive).toHaveBeenLastCalledWith("contact");
  notify([entry(footer, 0.5)]);
  expect(setActive).toHaveBeenLastCalledWith("projects");
  notify([leave(contact), leave(projects)]);
  expect(setActive).toHaveBeenLastCalledWith(undefined);

  cleanup?.();
  expect(disconnect).toHaveBeenCalledOnce();
});

it("leaves navigation alone without IntersectionObserver", () => {
  vi.stubGlobal("IntersectionObserver", undefined);
  expect(observeNavSections(vi.fn())).toBeUndefined();
});
