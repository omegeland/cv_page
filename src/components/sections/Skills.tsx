import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Skills({ locale }: { locale: Locale }) {
  return (
    <Section id="skills" title={getDictionary(locale).sections.skills}>
      <Text muted>…</Text>
    </Section>
  );
}
