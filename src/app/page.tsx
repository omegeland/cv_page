import type { Metadata } from "next";
import { Document } from "@/components/layout/Document";
import { defaultLocale, siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: siteConfig.siteName,
  robots: { index: siteConfig.indexable },
};

export default function Home() {
  const destination = `${process.env.BASE_PATH ?? ""}/${defaultLocale}`;
  return (
    <Document lang={defaultLocale}>
      <main>
        <meta httpEquiv="refresh" content={`0;url=${destination}`} />
        <noscript>
          <a href={destination}>Gå til CV-en</a>
        </noscript>
      </main>
    </Document>
  );
}
