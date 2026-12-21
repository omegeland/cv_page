import { evaluate } from "@mdx-js/mdx";
import Link from "next/link";
import * as runtime from "react/jsx-runtime";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

function assetUrl(src: string) {
  return src.startsWith("/") && !src.startsWith("//")
    ? (process.env.BASE_PATH ?? "") + src
    : src;
}

// Only evaluate trusted, repository-authored MDX during static generation.
export async function renderProjectBody(source: string, newTabLabel: string) {
  const { default: Body } = await evaluate(source, runtime);
  return (
    <div className="max-w-[65ch] space-y-5 text-base">
      <Body
        components={{
          h1: (props) => <Heading level={2} {...props} />,
          h2: (props) => <Heading level={2} {...props} />,
          h3: (props) => <Heading level={3} {...props} />,
          h4: (props) => <Heading level={4} {...props} />,
          p: Text,
          a: ({ href = "", children, title }) => {
            if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) {
              return (
                <ExternalLink
                  href={href}
                  title={title}
                  newTabLabel={newTabLabel}
                >
                  {children}
                </ExternalLink>
              );
            }
            return (
              <Link
                href={href}
                title={title}
                className="text-accent underline underline-offset-4"
              >
                {children}
              </Link>
            );
          },
          img: ({ src, alt, title }) => (
            // Markdown images have no intrinsic dimensions for next/image.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              loading="lazy"
              src={typeof src === "string" ? assetUrl(src) : src}
              alt={alt ?? ""}
              title={title}
              className="h-auto max-w-full rounded-card"
            />
          ),
          pre: (props) => (
            <pre
              className="overflow-x-auto rounded-card border border-border bg-surface p-4 text-sm"
              {...props}
            />
          ),
          code: ({ className, ...props }) => (
            <code
              className={`rounded-sm bg-surface px-1 font-mono text-sm in-[pre]:px-0 ${className ?? ""}`}
              {...props}
            />
          ),
          ul: (props) => (
            <ul
              className="list-disc space-y-1 pl-6 marker:text-accent"
              {...props}
            />
          ),
          ol: (props) => (
            <ol
              className="list-decimal space-y-1 pl-6 marker:text-accent"
              {...props}
            />
          ),
        }}
      />
    </div>
  );
}
