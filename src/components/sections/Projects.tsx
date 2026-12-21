import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Projects({ locale }: { locale: Locale }) {
  return (
    <Section id="projects" title={getDictionary(locale).sections.projects}>
      <Text muted>…</Text>
    </Section>
  );
}
