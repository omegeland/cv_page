import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Contact({ locale }: { locale: Locale }) {
  return (
    <Section id="contact" title={getDictionary(locale).sections.contact}>
      <Text muted>…</Text>
    </Section>
  );
}
