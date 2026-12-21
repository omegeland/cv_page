import { defaultLocale } from "@/site.config";

export default function Home() {
  const destination = `${process.env.BASE_PATH ?? ""}/${defaultLocale}`;
  return (
    <main>
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <noscript>
        <a href={destination}>Gå til CV-en</a>
      </noscript>
    </main>
  );
}
