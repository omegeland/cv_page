import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

// ImageResponse has no page stylesheet. Resolve the dark tokens at build time.
function darkPalette() {
  const css = readFileSync(
    join(process.cwd(), "src/styles/globals.css"),
    "utf8",
  );
  const dark = css.match(/\[data-theme="dark"\]\s*\{([^}]*)\}/)?.[1];
  if (!dark) throw new Error("Missing dark theme");
  return Object.fromEntries(
    [...dark.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, key, value]) => [
      key,
      value,
    ]),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });
  const { name, title } = getProfile(locale);
  const colors = darkPalette();
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "72px 84px",
        backgroundColor: colors.bg,
        backgroundImage: `radial-gradient(circle at 95% 5%, ${colors.glow}, ${colors.bg})`,
        color: colors.text,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          color: colors.muted,
          fontSize: 32,
        }}
      >
        <svg width="64" height="52" viewBox="0 0 64 52">
          <path
            d="M6 8 L24 26 L6 44"
            fill="none"
            stroke={colors.accent}
            strokeWidth="8"
          />
          <path d="M32 44 H58" stroke={colors["accent-2"]} strokeWidth="8" />
        </svg>
        <span style={{ marginLeft: 18 }}>{siteConfig.siteName}</span>
        <span style={{ marginLeft: "auto", letterSpacing: 4 }}>
          {locale.toUpperCase()}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontSize: name.length > 22 ? 72 : 92,
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          {name}
        </div>
        <div style={{ fontSize: 46, color: colors["accent-2"], marginTop: 12 }}>
          {title}
        </div>
      </div>
      <div
        style={{
          height: 6,
          backgroundImage: `linear-gradient(90deg, ${colors.accent}, ${colors["accent-2"]})`,
        }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
