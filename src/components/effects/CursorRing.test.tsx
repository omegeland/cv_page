import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CursorRing } from "./CursorRing";

describe("CursorRing", () => {
  it("renders nothing on the server, before the pointer gate opens", () => {
    expect(renderToStaticMarkup(<CursorRing />)).toBe("");
  });
});
