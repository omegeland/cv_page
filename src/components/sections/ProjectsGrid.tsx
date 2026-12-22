import Link from "next/link";
import { TiltCard } from "@/components/effects/TiltCard";
import { Card } from "@/components/ui/Card";
import { Heading } from "@/components/ui/Heading";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import type { Project } from "@/lib/content";
import type { Locale } from "@/site.config";
import { ProjectCover } from "./ProjectCover";

// The project page imports it from here.
export { ProjectCover };

export function ProjectFacts({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-meta">
      <time dateTime={String(project.year)} className="text-muted">
        {project.year}
      </time>
      <span className="text-accent">{project.status}</span>
    </div>
  );
}

export function ProjectTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}

export function ProjectsGrid({
  projects,
  locale,
  headingLevel,
}: {
  projects: Project[];
  locale: Locale;
  headingLevel: 2 | 3;
}) {
  return (
    <ul className="grid gap-6 wrap-anywhere sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.slug}>
          <TiltCard>
            <Link
              href={`/${locale}/projects/${project.slug}`}
              className="block h-full rounded-card"
            >
              <Card interactive className="flex h-full flex-col">
                <ProjectCover
                  cover={project.cover}
                  title={project.title}
                  compact
                />
                <div className="flex flex-1 flex-col gap-3 p-5.5">
                  <ProjectFacts project={project} />
                  <Heading level={headingLevel} size="lg">
                    {project.title}
                  </Heading>
                  <Text muted className="flex-1">
                    {project.summary}
                  </Text>
                  <ProjectTags tags={project.tags} />
                </div>
              </Card>
            </Link>
          </TiltCard>
        </li>
      ))}
    </ul>
  );
}
