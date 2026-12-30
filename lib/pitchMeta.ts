import type { Metadata } from "next";
import { lab } from "@/lab.config";
import { fmt, langs } from "./i18n";
import { pitch } from "./pitch";
import type { Site } from "./site";

/** The lab-owner page is a sales page: never indexed, never in the sitemap. */
export function pitchMeta(site: Site): Metadata {
  const p = pitch[site.lang];
  const abs = (path: string) => lab.siteUrl.replace(/\/$/, "") + path;
  const title = fmt(p.metaTitle, { lab: site.name });
  const description = fmt(p.metaDesc, { lab: site.name });
  const image = abs(`${site.root}/${site.lang}/og.png`);
  return {
    title,
    description,
    alternates: { languages: Object.fromEntries(langs.map((l) => [l, abs(`${site.root}/${l}/for-you/`)])) },
    robots: { index: false, follow: false },
    openGraph: { title, description, type: "website", images: [{ url: image, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    formatDetection: { telephone: false },
  };
}
