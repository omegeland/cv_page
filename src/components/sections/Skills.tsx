import { SkillIcon } from "@/components/effects/SkillIcon";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { getLanguages, getSkills } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Skills({ locale }: { locale: Locale }) {
  const { sections } = getDictionary(locale);
  const languages = getLanguages(locale);

  return (
    <Section id="skills" title={sections.skills}>
      <div className="grid gap-x-8 gap-y-6 wrap-anywhere md:grid-cols-2">
        {getSkills(locale).map(({ category, items }, index) => (
          <div key={category}>
            <Heading level={3} id={`skills-group-${index}`} className="mb-3">
              {category}
            </Heading>
            <ul
              aria-labelledby={`skills-group-${index}`}
              className={
                items.length === 3
                  ? "flex flex-wrap gap-2"
                  : "grid grid-cols-2 gap-2"
              }
            >
              {items.map((item) => (
                <li
                  key={item}
                  className="skill-tile flex min-h-13 flex-auto items-center gap-2 rounded-card border border-border bg-surface px-2.5 py-2 text-sm font-medium max-[22rem]:px-2 max-[22rem]:text-meta sm:gap-3 sm:px-4"
                >
                  <SkillIcon name={item} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {languages.length > 0 && (
          <div>
            <Heading level={3} id="skills-languages" className="mb-3">
              {sections.languages}
            </Heading>
            <ul
              aria-labelledby="skills-languages"
              className="divide-y divide-border rounded-card border border-border bg-surface px-4"
            >
              {languages.map(({ name, level }) => (
                <li
                  key={name}
                  className="flex min-h-13 flex-wrap items-center justify-between gap-x-4 py-2"
                >
                  <span>{name}</span>
                  <span className="text-muted">{level}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}
