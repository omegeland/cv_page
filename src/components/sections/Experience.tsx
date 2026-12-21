import { Section } from "@/components/ui/Section";
import { getExperience } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import { Timeline } from "./Timeline";

export function Experience({ locale }: { locale: Locale }) {
  return (
    <Section id="experience" title={getDictionary(locale).sections.experience}>
      <Timeline entries={getExperience(locale)} locale={locale} />
    </Section>
  );
}
