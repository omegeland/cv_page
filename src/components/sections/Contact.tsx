import { buttonClass, LinkButton } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { getProfile } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function Contact({ locale }: { locale: Locale }) {
  const { github, linkedin, cv } = getProfile(locale).links;
  const { sections, downloadCv, newTabLabel } = getDictionary(locale);
  const size =
    cv &&
    new Intl.NumberFormat(locale, { style: "unit", unit: "kilobyte" }).format(
      Math.ceil(cv.sizeBytes / 1000),
    );

  return (
    <Section id="contact" title={sections.contact}>
      <div className="flex flex-wrap gap-3">
        <ExternalLink
          href={github}
          newTabLabel={newTabLabel}
          className={buttonClass("secondary")}
        >
          GitHub
        </ExternalLink>
        <ExternalLink
          href={linkedin}
          newTabLabel={newTabLabel}
          className={buttonClass("secondary")}
        >
          LinkedIn
        </ExternalLink>
        {cv && (
          <LinkButton href={cv.href} download className="flex-wrap">
            {downloadCv}
            <span className="text-sm font-normal">(PDF, {size})</span>
          </LinkButton>
        )}
      </div>
    </Section>
  );
}
