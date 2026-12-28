import type { MetadataRoute } from "next";
import { lab } from "@/lab.config";
import { langs } from "@/lib/i18n";

export const dynamic = "force-static";
const pages = ["", "rates/", "packages/", "home-collection/", "about/"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (lab.mode === "demo") return [];
  return langs.flatMap((l) =>
    pages.map((p) => ({
      url: `${lab.siteUrl}/${l}/${p}`,
      alternates: { languages: Object.fromEntries(langs.map((x) => [x, `${lab.siteUrl}/${x}/${p}`])) },
    })),
  );
}
