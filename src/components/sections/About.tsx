import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function About({ locale }: { locale: Locale }) {
  return (
    <Section id="about" title={getDictionary(locale).sections.about}>
      <Text muted>…</Text>
    </Section>
  );
}
