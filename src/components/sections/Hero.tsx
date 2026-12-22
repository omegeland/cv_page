import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { LinkButton } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { getProfile } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import { HeroProjectsLink } from "./HeroProjectsLink";

export function Hero({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const dictionary = getDictionary(locale);
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="animate-enter pt-28 pb-22 text-center"
    >
      <HeroBackdrop />
      {/* A long single-word name must not widen a 320px screen. */}
      <Heading level={1} id="hero-heading" className="mb-4 wrap-break-word">
        {profile.name} <br />
        {/* 36px fits "Systemutvikler" at 320px and is the floor for gradient text. */}
        <span className="text-gradient max-sm:text-[2.25rem]">
          {profile.title}
        </span>
      </Heading>
      <Text size="lg" muted className="mx-auto">
        {profile.tagline}
      </Text>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {/* next/link adds BASE_PATH. */}
        <LinkButton href={profile.links.cv.href} download>
          {dictionary.downloadCv}
        </LinkButton>
        <HeroProjectsLink label={dictionary.viewProjects} />
      </div>
    </section>
  );
}
