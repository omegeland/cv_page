import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import { buildMetadata } from "@/lib/seo/metadata";
import { projectLocale } from "./locale";

type Props = PageProps<"/[locale]/projects">;

export async function generateMetadata({ params }: Props) {
  const locale = projectLocale((await params).locale);
  return buildMetadata(locale, "/projects", {
    title: getDictionary(locale).allProjects,
  });
}

export default async function ProjectsPage({ params }: Props) {
  const locale = projectLocale((await params).locale);
  return (
    <Container className="py-14">
      <Heading level={1} size="2xl" className="mb-7">
        {getDictionary(locale).allProjects}
      </Heading>
      <ProjectsGrid
        projects={getProjects(locale)}
        locale={locale}
        headingLevel={2}
      />
    </Container>
  );
}
