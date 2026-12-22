import { SkillIcon } from "@/components/effects/SkillIcon";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { getLanguages, getSkills } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Skills({ locale }: { locale: Locale }) {
  const { sections } = getDictionary(locale);
  const languages = getLanguages(locale);

  return (
    <Section id="skills" title={sections.skills}>
      <div className="grid gap-4 wrap-anywhere sm:grid-cols-2">
        {getSkills(locale).map(({ category, items }, index) => (
          <Card key={category} className="p-5">
            <Heading level={3} id={`skills-group-${index}`} className="mb-3">
              {category}
            </Heading>
            <ul
              aria-labelledby={`skills-group-${index}`}
              className="flex flex-wrap gap-2"
            >
              {items.map((item) => (
                <li key={item}>
                  <SkillIcon name={item} />
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Card>
        ))}
        {languages.length > 0 && (
          <Card className="p-5">
            <Heading level={3} id="skills-languages" className="mb-3">
              {sections.languages}
            </Heading>
            <ul aria-labelledby="skills-languages" className="space-y-2">
              {languages.map(({ name, level }) => (
                <li
                  key={name}
                  className="flex flex-wrap justify-between gap-x-4"
                >
                  <span>{name}</span>
                  <span className="text-muted">{level}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </Section>
  );
}
