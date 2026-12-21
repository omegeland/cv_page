import { Section } from "@/components/ui/Section";
import { getVolunteering } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import { Timeline } from "./Timeline";

export function Volunteering({ locale }: { locale: Locale }) {
  return (
    <Section
      id="volunteering"
      title={getDictionary(locale).sections.volunteering}
    >
      <Timeline entries={getVolunteering(locale)} locale={locale} />
    </Section>
  );
}
