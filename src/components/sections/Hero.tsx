import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { getProfile } from "@/lib/content";
import type { Locale } from "@/site.config";

export function Hero({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  return (
    <section id="hero" aria-labelledby="hero-heading" className="pt-28 pb-22">
      {/* A long single-word name must not widen a 320px screen. */}
      <Heading level={1} id="hero-heading" className="wrap-break-word">
        {profile.name}
      </Heading>
      <Text size="lg" muted>
        {profile.title}
      </Text>
    </section>
  );
}
