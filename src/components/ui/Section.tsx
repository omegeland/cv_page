import { Children, type ComponentProps, type ReactNode } from "react";
import { Reveal } from "@/components/effects/Reveal";
import { cx } from "./cx";
import { Heading } from "./Heading";

type SectionProps = Omit<ComponentProps<"section">, "title"> & {
  /** Anchor target; also names the heading for `aria-labelledby`. */
  id: string;
  title: ReactNode;
};

export function Section({
  id,
  title,
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = `${id}-heading`;
  const heading = (
    <Heading level={2} id={headingId} className="mb-7">
      {title}
    </Heading>
  );
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      // scroll-mt keeps anchored headings clear of the sticky header.
      className={cx("cv-section scroll-mt-20 py-14", className)}
      {...props}
    >
      {Children.map([heading, children], (block, index) =>
        id === "hero" || block == null ? (
          block
        ) : (
          <Reveal stagger={index}>{block}</Reveal>
        ),
      )}
    </section>
  );
}
