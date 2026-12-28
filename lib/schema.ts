import { z } from "zod";

const l10n = z.object({ en: z.string().min(1), hi: z.string().min(1), mr: z.string().min(1) });

export const groups = [
  "blood", "sugar", "thyroid", "liver", "kidney", "lipid", "vitamins",
  "fever", "urine", "hormones", "sonography", "xray", "ecg",
] as const;
export const samples = ["edta", "fluoride", "serum", "citrate", "urine", "stool", "none"] as const;
export const reportTimes = ["30-min", "1-hour", "same-day", "next-day", "2-days"] as const;

export const testSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  group: z.enum(groups),
  short: z.string().min(1),
  name: l10n,
  keywords: z.array(z.string()),
  price: z.number().int().positive(),
  sample: z.enum(samples),
  fasting: z.number().int().min(0).max(14), // hours, 0 = no fasting
  report: z.enum(reportTimes),
  popular: z.boolean().optional(),
});

export const packageSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: l10n,
  suits: l10n,
  tests: z.array(z.string()).min(1),
  price: z.number().int().positive(),
});

export const demoLabSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(60),
  area: z.string().min(1).max(60),
});

export function validateAll(tests: unknown, packages: unknown, demoLabs: unknown) {
  const t = z.array(testSchema).parse(tests);
  const p = z.array(packageSchema).parse(packages);
  const d = z.array(demoLabSchema).parse(demoLabs);
  const ids = new Set<string>();
  for (const x of t) {
    if (ids.has(x.id)) throw new Error(`tests.json: duplicate id "${x.id}"`);
    ids.add(x.id);
  }
  for (const pk of p)
    for (const id of pk.tests)
      if (!ids.has(id)) throw new Error(`packages.json: package "${pk.id}" lists unknown test "${id}"`);
  const slugs = new Set<string>();
  for (const x of d) {
    if (slugs.has(x.slug)) throw new Error(`demo-labs.json: duplicate slug "${x.slug}"`);
    slugs.add(x.slug);
  }
  return { tests: t, packages: p, demoLabs: d };
}

export type Test = z.infer<typeof testSchema>;
export type Package = z.infer<typeof packageSchema>;
export type DemoLab = z.infer<typeof demoLabSchema>;
export type Group = (typeof groups)[number];
export type Sample = (typeof samples)[number];
export type ReportTime = (typeof reportTimes)[number];
