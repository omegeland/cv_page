import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it } from "vitest";
import { Reveal } from "./Reveal";

it("renders its content in a visible, unstyled-by-default element", () => {
  const html = render(
    <Reveal as="li" stagger={2} delay={100} className="x">
      Hello
    </Reveal>,
  );
  expect(html).toMatch(/^<li class="reveal x"/);
  expect(html).toContain("--reveal-i:2");
  expect(html).toContain("--reveal-delay:100ms");
  expect(html).toContain(">Hello</li>");
  // Hidden state lives in CSS behind html.js-motion; never inline.
  expect(html).not.toContain("opacity");
});

it("caps the stagger so a long list does not wait forever", () => {
  expect(render(<Reveal stagger={40} />)).toContain("--reveal-i:8");
});
