import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Experience({ locale }: { locale: Locale }) {
  return (
    <Section id="experience" title={getDictionary(locale).sections.experience}>
      <Text muted>…</Text>
    </Section>
  );
}
