import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { getProfile } from "@/lib/content";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/site.config";

export function About({ locale }: { locale: Locale }) {
  const { about, photo } = getProfile(locale);
  return (
    <Section id="about" title={getDictionary(locale).sections.about}>
      <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
        <Text muted>{about}</Text>
        {/* Below the fold, so lazy. next/image does not add BASE_PATH. */}
        <Image
          src={`${process.env.BASE_PATH ?? ""}${photo.src}`}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="h-auto w-full max-w-60 shrink-0 self-start rounded-card border border-border"
        />
      </div>
    </Section>
  );
}
