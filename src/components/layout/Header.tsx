import Link from "next/link";
import { PaletteButton } from "@/components/effects/PaletteButton";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/lib/i18n/dictionary";
import { paletteLabels } from "@/lib/palette/labels";
import { siteConfig, type Locale } from "@/site.config";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Nav } from "./Nav";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  // Nav hrefs are bare hashes into the home page; prefix it for other pages.
  const items = siteConfig.nav.map((item) => ({
    id: item.id,
    href: `/${locale}${item.href}`,
    label: t.sections[item.labelKey],
  }));

  return (
    <header className="sticky top-3 z-10 mt-3">
      <Container className="max-[360px]:px-3">
        <div className="relative flex h-14 items-center gap-1 rounded-pill border border-border bg-surface pr-2 pl-4 supports-[backdrop-filter]:bg-surface/80 supports-[backdrop-filter]:backdrop-blur-[10px]">
          <Link
            href={`/${locale}`}
            className="rounded-pill font-head text-sm font-semibold whitespace-nowrap"
          >
            {siteConfig.siteName}
          </Link>
          <Nav
            items={items}
            labels={{
              navigation: t.navigation,
              openMenu: t.openMenu,
              closeMenu: t.closeMenu,
            }}
          />
          <LocaleSwitcher
            locale={locale}
            label={t.switchLanguage}
            basePath={process.env.BASE_PATH ?? ""}
          />
          <PaletteButton label={paletteLabels[locale].open} />
          <ThemeToggle label={t.useLightTheme} />
        </div>
      </Container>
    </header>
  );
}
