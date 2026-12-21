import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Volunteering } from "@/components/sections/Volunteering";
import { Container } from "@/components/ui/Container";
import { isLocale } from "@/lib/i18n";
import { PersonJsonLd } from "@/lib/seo/PersonJsonLd";

export default async function LocalePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <Container>
      <PersonJsonLd locale={locale} />
      <Hero locale={locale} />
      <About locale={locale} />
      <Experience locale={locale} />
      <Education locale={locale} />
      <Skills locale={locale} />
      <Projects locale={locale} />
      <Volunteering locale={locale} />
      <Contact locale={locale} />
    </Container>
  );
}
