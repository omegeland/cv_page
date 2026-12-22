import { Reveal } from "@/components/effects/Reveal";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import type { Education, Experience } from "@/lib/content";
import { formatDate, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n/dictionary";

type TimelineProps = {
  entries: (Experience | Education)[];
  locale: Locale;
};

/** Newest start first. Entry titles are `h3`, so place it under an `h2`. */
export function Timeline({ entries, locale }: TimelineProps) {
  const { present } = getDictionary(locale);
  const date = (value: string) => (
    <time dateTime={value}>{formatDate(value, locale)}</time>
  );
  // ISO partial dates sort as strings.
  const sorted = entries.toSorted((a, b) => b.start.localeCompare(a.start));

  return (
    <ol className="timeline relative grid grid-cols-1 gap-4">
      {sorted.map((entry, index) => (
        <Reveal
          as="li"
          key={index}
          stagger={index + 1}
          className="relative pl-7 sm:pl-10"
        >
          <Card className="grid grid-cols-1 gap-1.5 p-6 wrap-break-word sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6">
            <Text
              size="meta"
              muted
              className="font-mono sm:pt-1 [&_time]:whitespace-nowrap"
            >
              {date(entry.start)} – {entry.end ? date(entry.end) : present}
            </Text>
            <div>
              <Heading level={3}>
                {"role" in entry ? entry.role : entry.degree}
              </Heading>
              <Text size="sm" className="text-accent">
                {entry.organisation}
              </Text>
              {entry.bullets.length > 0 && (
                <ul className="mt-2.5 max-w-[65ch] list-disc pl-5 text-muted">
                  {entry.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </Reveal>
      ))}
    </ol>
  );
}
