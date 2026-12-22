import type { ReactNode } from "react";
import { CommandPalette } from "@/components/effects/CommandPalette";
import { PointerEffects } from "@/components/effects/PointerEffects";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import type { Locale } from "@/site.config";
import { fontVariables } from "@/styles/fonts";
import { themeScript } from "./helpers";

/** The one html/body pair of a page: fonts, language and before-paint theme. */
export function Document({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      className={fontVariables}
      data-theme="dark"
      suppressHydrationWarning
    >
      {/* The rule is for the pages router; App Router layouts own <head>. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        {children}
        <PointerEffects />
        <ScrollProgress />
        <CommandPalette locale={lang} />
      </body>
    </html>
  );
}
