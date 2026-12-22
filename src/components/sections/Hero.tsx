import { Magnetic } from "@/components/effects/Magnetic";
import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { LinkButton } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { getProfile } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";
import type { CSSProperties } from "react";
import { HeroProjectsLink } from "./HeroProjectsLink";

export function Hero({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const dictionary = getDictionary(locale);
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="pt-28 pb-22 text-center"
    >
      <HeroBackdrop />
      {/* A long single-word name must not widen a 320px screen. */}
      <Heading level={1} id="hero-heading" className="mb-4 wrap-break-word">
        <span className="hero-in inline-block">{profile.name}</span> <br />
        {/* 36px fits "Systemutvikler" at 320px and is the floor for gradient text. */}
        <span
          className="hero-in text-gradient inline-block max-sm:text-[2.25rem]"
          style={{ "--i": 1 } as CSSProperties}
        >
          {profile.title}
        </span>
      </Heading>
      <Text
        size="lg"
        muted
        className="hero-in typed mx-auto w-fit"
        style={{ "--i": 2, "--chars": profile.tagline.length } as CSSProperties}
      >
        <span className="typed-text">{profile.tagline}</span>
      </Text>
      <div
        className="hero-in mt-8 flex flex-wrap justify-center gap-3"
        style={{ "--i": 3 } as CSSProperties}
      >
        {/* next/link adds BASE_PATH. */}
        {profile.links.cv && (
          <Magnetic>
            <LinkButton href={profile.links.cv.href} download>
              {dictionary.downloadCv}
            </LinkButton>
          </Magnetic>
        )}
        <Magnetic>
          <HeroProjectsLink label={dictionary.viewProjects} />
        </Magnetic>
      </div>
    </section>
  );
}
