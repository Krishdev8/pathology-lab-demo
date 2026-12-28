import { lab, type Lang } from "@/lab.config";
import { dicts, type Dict } from "./i18n";
import { demoLabsForBuild as demoLabs } from "./data";

export type Site = {
  lang: Lang;
  t: Dict;
  name: string;
  area: string;
  demo: boolean;
  /** href prefix for this site's pages, e.g. "/en" or "/demo/sample-lab/en" */
  base: string;
  /** href prefix without the language, e.g. "" or "/demo/sample-lab" */
  root: string;
  phone: string | null; // digits only, or null when no number is set
  wa: string | null;
  phoneDisplay: string | null;
  indexable: boolean;
  isDemoLink: boolean;
};

const demoDigits = (process.env.NEXT_PUBLIC_DEMO_PHONE || "").replace(/\D/g, "") || null;
const pretty = (d: string) =>
  d.length === 12 && d.startsWith("91") ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`;

export function getSite(lang: Lang, slug?: string): Site {
  const t = dicts[lang];
  const demoLab = slug ? demoLabs.find((d) => d.slug === slug) : undefined;
  if (slug && !demoLab) throw new Error(`Unknown demo lab "${slug}"`);
  const demo = lab.mode === "demo" || !!demoLab;
  const root = demoLab ? `/demo/${demoLab.slug}` : "";
  return {
    lang,
    t,
    name: demoLab ? demoLab.name : lab.name[lang],
    area: demoLab ? demoLab.area : lab.area[lang],
    demo,
    base: `${root}/${lang}`,
    root,
    phone: demo ? demoDigits : lab.phone,
    wa: demo ? demoDigits : lab.whatsapp,
    phoneDisplay: demo ? (demoDigits ? pretty(demoDigits) : null) : lab.phoneDisplay,
    indexable: !demo,
    isDemoLink: !!demoLab,
  };
}

export const waLink = (digits: string | null, text: string) =>
  `https://wa.me/${digits ?? ""}?text=${encodeURIComponent(text)}`;
