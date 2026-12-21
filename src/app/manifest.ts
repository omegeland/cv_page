import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const root = `${process.env.BASE_PATH ?? ""}/`;
  return {
    name: siteConfig.siteName,
    start_url: root + siteConfig.defaultLocale,
    scope: root,
    display: "standalone",
    icons: [192, 512].map((size) => ({
      src: `${root}icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
    })),
  };
}
