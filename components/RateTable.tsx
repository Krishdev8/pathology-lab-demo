"use client";
import { useEffect, useState } from "react";
import type { Lang } from "@/lab.config";
import type { Group, Test } from "@/lib/schema";
import { fmt, rupee, type Dict } from "@/lib/i18n";
import { matches } from "@/lib/search";
import { waLink } from "@/lib/site";
import { useSelection } from "@/lib/selection";
import { IconCheck, IconPrint, IconSearch, IconShare, IconWhatsApp, IconClock } from "./icons";

type Props = {
  tests: Test[];
  groups: Group[];
  lang: Lang;
  t: Dict;
  /** search text per test id, built on the server */
  hay: Record<string, string>;
  labName: string;
  scope: string;
  wa: string | null;
};

export function RateTable({ tests, groups, lang, t, hay, labName, scope, wa }: Props) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<Group | "all">("all");
  const [url, setUrl] = useState("");
  const sel = useSelection(scope);

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const g = p.get("g");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read ?q= and ?g= from the home page links once
    setUrl(location.origin + location.pathname);
    if (p.get("q")) setQ(p.get("q")!);
    if (g && (groups as string[]).includes(g)) setGroup(g as Group);
  }, [groups]);

  const visible = (x: Test) => (group === "all" || x.group === group) && (!q.trim() || matches(hay[x.id], q));
  const shown = tests.filter(visible);
  const fasting = (x: Test) => (x.fasting ? fmt(t.fastingHours, { n: x.fasting }) : t.noFasting);
  const tubeDot = (x: Test) => (
    <span aria-hidden className="inline-block size-3 shrink-0 rounded-full ring-1 ring-black/20" style={{ background: x.sample === "none" ? "#fff" : `var(--color-tube-${x.sample})` }} />
  );
  const doPrint = () => {
    setQ("");
    setGroup("all");
    setTimeout(() => window.print(), 50);
  };

  return (
    <div>
      <div className="no-print sticky top-0 z-20 -mx-4 border-b border-rule bg-white/95 px-4 pb-3 pt-3 backdrop-blur">
        <label htmlFor="rate-q" className="sr-only">{t.searchLabel}</label>
        <div className="relative">
          <IconSearch className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            id="rate-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            enterKeyHint="search"
            className="h-14 w-full rounded-full border-2 border-rule bg-page pl-12 pr-4 text-[17px] outline-none placeholder:text-muted/80 focus:border-brand focus:bg-white"
          />
        </div>
        <div role="group" aria-label={t.colTest} className="scroller -mx-4 mt-3 flex gap-2 px-4">
          {(["all", ...groups] as const).map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-[15px] font-bold ${
                group === g ? "border-navy bg-navy text-white" : "border-rule bg-white text-ink hover:border-brand"
              }`}
            >
              {g === "all" ? t.allTests : t.groups[g]}
            </button>
          ))}
        </div>
      </div>

      <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-[15px] font-semibold text-muted">{shown.length === 1 ? t.count1 : fmt(t.count, { n: shown.length })}</p>
        <button type="button" onClick={doPrint} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rule bg-white px-4 text-[15px] font-bold text-brand-dark hover:bg-page">
          <IconPrint className="size-5" />{t.print}
        </button>
      </div>

      {shown.length === 0 && (
        <div className="no-print mt-4 rounded-3xl bg-sky p-6">
          <p className="text-[17px]">{fmt(t.noResults, { q })}</p>
          <a href={waLink(wa, fmt(t.wa.hello, { lab: labName }) + (q ? ` (${q})` : ""))} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-action px-5 font-bold text-white">
            <IconWhatsApp className="size-5" /> {t.askOnWhatsApp}
          </a>
        </div>
      )}

      <table className="mt-2 w-full border-separate border-spacing-0 print:border-collapse print:text-[10pt]">
        <thead className="sr-only md:not-sr-only print:not-sr-only">
          <tr className="text-left text-[13.5px] text-muted print:text-black">
            <th scope="col" className="py-3 pl-4 font-semibold print:pl-0">{t.colTest}</th>
            <th scope="col" className="font-semibold">{t.colSample}</th>
            <th scope="col" className="font-semibold">{t.colFasting}</th>
            <th scope="col" className="font-semibold">{t.colReport}</th>
            <th scope="col" className="pr-4 text-right font-semibold">{t.colPrice}</th>
            <th scope="col" className="print:hidden"><span className="sr-only">{t.add}</span></th>
          </tr>
        </thead>
        {groups.map((g) => {
          const rows = tests.filter((x) => x.group === g);
          return (
            <tbody key={g} className="rate-group" hidden={!rows.some(visible)}>
              <tr className="block md:table-row print:table-row">
                <th colSpan={6} scope="colgroup" className="block pb-2 pt-7 text-left text-[22px] font-extrabold text-ink md:table-cell print:table-cell print:pb-1 print:pt-3 print:text-[11.5pt]">
                  {t.groups[g]}
                </th>
              </tr>
              {rows.map((x) => {
                const on = sel.has(x.id);
                const share = waLink(null, fmt(t.wa.share, { t: x.name[lang], s: x.short, lab: labName, p: x.price.toLocaleString("en-IN"), url }));
                const shareLink = (cls: string) => (
                  <a href={share} aria-label={fmt(t.shareTest, { t: x.name[lang] })} className={`items-center gap-1 font-semibold text-brand ${cls}`}>
                    <IconShare className="size-[18px]" />{t.share}
                  </a>
                );
                return (
                  <tr
                    key={x.id}
                    hidden={!visible(x)}
                    className={`rate-row mb-2.5 grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-3 rounded-2xl border p-4 md:mb-0 md:table-row md:rounded-none md:border-0 md:p-0 print:table-row print:border-0 print:p-0 ${
                      on ? "border-action bg-[#f0fbf5]" : "border-rule bg-white"
                    }`}
                  >
                    <td className="row-span-2 md:border-b md:border-rule md:py-4 md:pl-4 print:border-b print:border-[#999] print:py-[3pt] print:pl-0">
                      <span className="block text-[17px] font-bold leading-snug print:inline print:text-[10.5pt]">{x.name[lang]}</span>
                      <span className="mt-1 inline-block rounded-full bg-page px-2 py-0.5 text-[13px] font-bold text-brand-dark print:ml-1 print:mt-0 print:bg-transparent print:p-0 print:text-[9pt] print:text-black print:before:content-['·_']">{x.short}</span>
                      <div className="mt-2.5 grid gap-1 text-[14.5px] text-muted md:hidden print:hidden">
                        <span className="inline-flex items-center gap-2">{tubeDot(x)}{t.samples[x.sample]} · {fasting(x)}</span>
                        <span className="inline-flex items-center gap-2"><IconClock className="size-4 text-brand" />{fmt(t.reportIn, { t: t.report[x.report] })}</span>
                        {shareLink("-mb-2 inline-flex min-h-11 w-fit")}
                      </div>
                    </td>
                    <td className="hidden md:table-cell md:border-b md:border-rule md:py-4 md:pr-4 print:table-cell print:border-b print:border-[#999] print:py-[3pt]">
                      <span className="inline-flex items-center gap-2 text-[15px]">{tubeDot(x)}<span>{t.samples[x.sample]}<span className="block text-[13px] text-muted print:hidden">{t.tubes[x.sample]}</span></span></span>
                    </td>
                    <td className="hidden text-[15px] md:table-cell md:border-b md:border-rule md:py-4 md:pr-4 print:table-cell print:border-b print:border-[#999] print:py-[3pt]">{fasting(x)}</td>
                    <td className="hidden text-[15px] md:table-cell md:border-b md:border-rule md:py-4 md:pr-4 print:table-cell print:border-b print:border-[#999] print:py-[3pt]">{t.report[x.report]}</td>
                    <td className="num col-start-2 row-start-1 text-right text-[22px] font-extrabold text-ink md:border-b md:border-rule md:py-4 md:pr-4 print:border-b print:border-[#999] print:py-[3pt] print:text-[10.5pt]">
                      {rupee(x.price)}
                    </td>
                    <td className="col-start-2 row-start-2 self-end text-right md:border-b md:border-rule md:py-4 md:pr-4 print:hidden">
                      <span className="inline-flex items-center gap-4">
                        {shareLink("hidden md:inline-flex")}
                        <button
                          type="button"
                          aria-pressed={on}
                          aria-label={`${on ? t.added : t.add}: ${x.name[lang]}`}
                          onClick={() => sel.toggle(x.id)}
                          className={`inline-flex min-h-11 min-w-[92px] items-center justify-center gap-1.5 rounded-full border-2 px-4 text-[15px] font-bold ${
                            on ? "border-action bg-action text-white" : "border-brand bg-white text-brand hover:bg-sky"
                          }`}
                        >
                          {on ? <IconCheck className="size-4" /> : <span aria-hidden className="text-lg leading-none">+</span>}
                          {on ? t.added : t.add}
                        </button>
                      </span>
                    </td>
                  </tr>
                );
              })}
              {g === "sonography" && (
                <tr className="block md:table-row print:table-row">
                  <td colSpan={6} className="block py-3 text-[14.5px] font-semibold text-alert md:table-cell md:pl-4 print:table-cell print:pl-0 print:text-[9pt] print:text-black">{t.sonoNote}</td>
                </tr>
              )}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}
