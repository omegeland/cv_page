import { renderToStaticMarkup as render } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button, LinkButton } from "./Button";
import { Card } from "./Card";
import { Container } from "./Container";
import { ExternalLink } from "./ExternalLink";
import { Heading } from "./Heading";
import { Section } from "./Section";
import { Tag } from "./Tag";
import { Text } from "./Text";
import { VisuallyHidden } from "./VisuallyHidden";

describe("ui primitives", () => {
  it("labels a section with its own heading", () => {
    const html = render(
      <Section id="work" title="Work">
        body
      </Section>,
    );
    expect(html).toContain('aria-labelledby="work-heading"');
    expect(html).toMatch(/<h2 [^>]*id="work-heading"[^>]*>Work<\/h2>/);
  });

  it("staggers the section heading, introduction and content in reading order", () => {
    const html = render(
      <Section id="work" title="Work">
        <p>Intro</p>
        <article>Details</article>
      </Section>,
    );
    expect(html.match(/--reveal-i:\d+/g)).toEqual([
      "--reveal-i:0",
      "--reveal-i:1",
      "--reveal-i:2",
    ]);
    expect(html).toMatch(
      /Work<\/h2>.*<p>Intro<\/p>.*<article>Details<\/article>/,
    );
  });

  it("keeps hero content outside scroll reveals", () => {
    const html = render(
      <Section id="hero" title="Name">
        <p>Tagline</p>
      </Section>,
    );
    expect(html).not.toContain("reveal");
    expect(html).toContain("Name</h2><p>Tagline</p>");
  });

  it("separates heading level from visual size", () => {
    const html = render(
      <Heading level={1} size="2xl">
        Projects
      </Heading>,
    );
    expect(html).toMatch(/^<h1 class="[^"]*text-2xl/);
  });

  it("opens external links safely and announces the new tab", () => {
    const html = render(
      <ExternalLink href="https://github.com" newTabLabel="ny fane">
        GitHub
      </ExternalLink>,
    );
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('<span class="sr-only"> (ny fane)</span>');
  });

  it("does not submit forms unless asked", () => {
    expect(render(<Button>Go</Button>)).toContain('type="button"');
    expect(render(<Button type="submit">Go</Button>)).toContain(
      'type="submit"',
    );
  });

  it("renders a button link as an anchor with the variant", () => {
    const html = render(
      <LinkButton href="/en/projects" variant="secondary">
        Projects
      </LinkButton>,
    );
    expect(html).toMatch(/^<a [^>]*bg-surface/);
    expect(html).toContain('href="/en/projects"');
  });

  it("marks every card for pointer effects", () => {
    expect(render(<Card interactive />)).toMatch(
      /^<div data-spotlight="" class="card /,
    );
  });

  it("lifts only interactive cards", () => {
    expect(render(<Card />)).not.toContain("translate");
    expect(render(<Card interactive />)).toContain(
      "motion-safe:hover:-translate-y-1",
    );
  });

  it("keeps a caller's class and passes content through", () => {
    for (const html of [
      render(<Container className="extra">x</Container>),
      render(<Text className="extra">x</Text>),
      render(<Tag className="extra">x</Tag>),
      render(<VisuallyHidden className="extra">x</VisuallyHidden>),
    ]) {
      expect(html).toMatch(/class="[^"]* extra">x</);
    }
  });
});
