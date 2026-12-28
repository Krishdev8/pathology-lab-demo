import type { Metadata } from "next";
import { lab } from "@/lab.config";
import { fmt, langs } from "./i18n";
import { tests } from "./data";
import type { Site } from "./site";
import type { PageKey } from "@/components/Shell";

export function pageMeta(site: Site, page: PageKey): Metadata {
  const { t } = site;
  const v = { lab: site.name, area: site.area, n: tests.length };
  const titles: Record<PageKey, string> = {
    "": `${site.name}, ${site.area}`,
    rates: `${t.ratesTitle} | ${site.name}`,
    packages: `${t.packagesTitle} | ${site.name}`,
    "home-collection": `${t.collectionTitle} | ${site.name}`,
    about: `${t.aboutTitle} | ${site.name}`,
  };
  const desc: Record<PageKey, string> = {
    "": fmt(t.metaHome, v), rates: fmt(t.metaRates, v), packages: fmt(t.metaPackages, v),
    "home-collection": fmt(t.metaCollection, v), about: fmt(t.metaAbout, v),
  };
  // Absolute URLs built by hand, so a site under a sub-path (GitHub Pages) keeps its path.
  const abs = (p: string) => lab.siteUrl.replace(/\/$/, "") + p;
  const path = (l: string) => abs(`${site.root}/${l}/${page ? page + "/" : ""}`);
  const image = abs(`${site.root}/${site.lang}/og.png`);
  return {
    title: titles[page],
    description: desc[page],
    alternates: {
      canonical: path(site.lang),
      languages: { ...Object.fromEntries(langs.map((l) => [l, path(l)])), "x-default": path("en") },
    },
    robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { title: titles[page], description: desc[page], type: "website", locale: site.lang === "en" ? "en_IN" : `${site.lang}_IN`, siteName: site.name, url: path(site.lang), images: [{ url: image, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title: titles[page], description: desc[page], images: [image] },
    formatDetection: { telephone: false },
  };
}
