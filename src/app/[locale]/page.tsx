import { notFound } from "next/navigation";
import { getProfile } from "@/lib/content";
import { isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const profile = getProfile(locale);
  return (
    <main lang={locale}>
      <h1>{profile.name}</h1>
      <p>{profile.title}</p>
    </main>
  );
}
