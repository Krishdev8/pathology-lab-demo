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
  const path = (l: string) => `${site.root}/${l}/${page ? page + "/" : ""}`;
  return {
    metadataBase: new URL(lab.siteUrl),
    title: titles[page],
    description: desc[page],
    alternates: {
      canonical: path(site.lang),
      languages: { ...Object.fromEntries(langs.map((l) => [l, path(l)])), "x-default": path("en") },
    },
    robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { title: titles[page], description: desc[page], type: "website", locale: site.lang === "en" ? "en_IN" : `${site.lang}_IN`, siteName: site.name },
    twitter: { card: "summary_large_image", title: titles[page], description: desc[page] },
    formatDetection: { telephone: false },
  };
}
