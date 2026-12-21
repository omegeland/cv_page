import { Section } from "@/components/ui/Section";
import { getEducation } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import { Timeline } from "./Timeline";

export function Education({ locale }: { locale: Locale }) {
  return (
    <Section id="education" title={getDictionary(locale).sections.education}>
      <Timeline entries={getEducation(locale)} locale={locale} />
    </Section>
  );
}
