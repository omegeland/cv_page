import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Education({ locale }: { locale: Locale }) {
  return (
    <Section id="education" title={getDictionary(locale).sections.education}>
      <Text muted>…</Text>
    </Section>
  );
}
