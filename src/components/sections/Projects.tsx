import { LinkButton } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import { ProjectsGrid } from "./ProjectsGrid";

export function Projects({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const featured = getProjects(locale).filter((project) => project.featured);
  return (
    <Section id="projects" title={t.sections.projects}>
      <ProjectsGrid projects={featured} locale={locale} headingLevel={3} />
      <LinkButton
        className="mt-7"
        variant="secondary"
        href={`/${locale}/projects`}
      >
        {t.allProjects}
      </LinkButton>
    </Section>
  );
}
