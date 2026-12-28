import type { Lang } from "@/lab.config";
import type { Test } from "./schema";
import type { Dict } from "./i18n";

/** Lower-case, drop spaces, hyphens, dots and joiners so "X-ray", "xray" and "एक्स-रे" all match. */
export const norm = (s: string) => s.normalize("NFC").toLowerCase().replace(/[\s\-.,/()'’\u200d\u200c]+/g, "");

/** Every name a patient might type for a test: short name, all three languages, keywords, group names. */
export function haystack(t: Test, d: Record<Lang, Dict>) {
  return norm(
    [t.short, t.name.en, t.name.hi, t.name.mr, ...t.keywords, d.en.groups[t.group], d.hi.groups[t.group], d.mr.groups[t.group]].join("|"),
  );
}

export function matches(hay: string, q: string) {
  const tokens = q.split(/\s+/).map(norm).filter(Boolean);
  return tokens.every((tok) => hay.includes(tok));
}
