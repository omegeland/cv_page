import { renderToStaticMarkup as render } from "react-dom/server";
import { expect, it } from "vitest";
import { tiltFraction } from "@/components/effects/TiltCard";
import type { Project } from "@/lib/content";
import { initials } from "./ProjectCover";
import { ProjectsGrid } from "./ProjectsGrid";

const project = {
  slug: "cv-site",
  title: "CV site",
  summary: "A static site.",
  year: 2026,
  status: "Live",
  tags: ["Next.js"],
} as unknown as Project;

it("keeps the card a single link named by its text, with a decorative cover", () => {
  const html = render(
    <ProjectsGrid projects={[project]} locale="en" headingLevel={2} />,
  );
  expect(html.match(/<a /g)).toHaveLength(1);
  expect(html).toContain('href="/en/projects/cv-site"');
  expect(html).not.toContain("aria-label");
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain("<span>CS</span>");
  // Tilt stays off until the client confirms a fine pointer and motion.
  expect(html).not.toContain("data-tilt");
});

it("makes initials from the title", () => {
  expect(initials("CV site")).toBe("CS");
  expect(initials("Portfolio")).toBe("PO");
  expect(initials("Åse & Øyvind")).toBe("ÅØ");
  expect(initials("")).toBe("");
});

it("maps the pointer to -1..1 and clamps outside the card", () => {
  const rect = { left: 100, top: 100, width: 200, height: 100 };
  expect(tiltFraction(200, 150, rect)).toEqual({ rx: -0, ry: 0 });
  expect(tiltFraction(300, 100, rect)).toEqual({ rx: 1, ry: 1 });
  expect(tiltFraction(0, 999, rect)).toEqual({ rx: -1, ry: -1 });
});
