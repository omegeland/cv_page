import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Volunteering({ locale }: { locale: Locale }) {
  return (
    <Section
      id="volunteering"
      title={getDictionary(locale).sections.volunteering}
    >
      <Text muted>…</Text>
    </Section>
  );
}
