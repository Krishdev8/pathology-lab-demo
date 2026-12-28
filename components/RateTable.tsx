"use client";
import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/lab.config";
import type { Group, Test } from "@/lib/schema";
import { fmt, rupee, type Dict } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { IconPrint, IconSearch, IconShare, IconWhatsApp } from "./icons";

const norm = (s: string) => s.normalize("NFC").toLowerCase().replace(/[\s\-.,/()'’‍‌]+/g, "");

export function haystack(t: Test, d: Record<Lang, Dict>) {
  return norm(
    [t.short, t.name.en, t.name.hi, t.name.mr, ...t.keywords, d.en.groups[t.group], d.hi.groups[t.group], d.mr.groups[t.group]].join("|"),
  );
}

export function matches(hay: string, q: string) {
  const tokens = q.split(/\s+/).map(norm).filter(Boolean);
  return tokens.every((tok) => hay.includes(tok));
}

type Props = {
  tests: Test[];
  groups: Group[];
  lang: Lang;
  t: Dict;
  dicts: Record<Lang, Dict>;
  labName: string;
  wa: string | null;
};

export function RateTable({ tests, groups, lang, t, dicts, labName, wa }: Props) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<Group | "all">("all");
  const [sel, setSel] = useState<string[]>([]);
  const [url, setUrl] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the ?q= from the home search once
    setUrl(location.origin + location.pathname);
    const p = new URLSearchParams(location.search).get("q");
    if (p) setQ(p);
  }, []);

  const hay = useMemo(() => new Map(tests.map((x) => [x.id, haystack(x, dicts)])), [tests, dicts]);
  const visible = (x: Test) => (group === "all" || x.group === group) && (!q.trim() || matches(hay.get(x.id)!, q));
  const shown = tests.filter(visible);
  const chosen = tests.filter((x) => sel.includes(x.id));
  const total = chosen.reduce((a, x) => a + x.price, 0);

  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const listMsg = [
    fmt(t.wa.list, { lab: labName }),
    ...chosen.map((x, i) => `${i + 1}. ${x.name[lang]} (${x.short}): ${rupee(x.price)}`),
    `${t.total}: ${rupee(total)}`,
    t.wa.listEnd,
  ].join("\n");

  const fasting = (x: Test) => (x.fasting ? fmt(t.fastingHours, { n: x.fasting }) : t.noFasting);
  const tubeDot = (x: Test) => (
    <span
      aria-hidden
      className={`inline-block size-3 shrink-0 rounded-full ring-1 ring-black/25 ${x.sample === "none" ? "bg-white" : ""}`}
      style={x.sample === "none" ? undefined : { background: `var(--color-tube-${x.sample})` }}
    />
  );

  const doPrint = () => {
    setQ("");
    setGroup("all");
    setTimeout(() => window.print(), 50);
  };

  return (
    <div>
      <div className="no-print sticky top-[106px] z-20 -mx-4 border-b border-rule bg-white px-4 pb-3 pt-2">
        <label htmlFor="rate-q" className="sr-only">{t.searchLabel}</label>
        <div className="relative">
          <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            id="rate-q"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            enterKeyHint="search"
            className="h-13 w-full rounded-xl border-2 border-rule bg-white pl-11 pr-3 text-[17px] outline-none placeholder:text-muted/80 focus:border-brand"
          />
        </div>
        <div role="group" aria-label={t.colTest} className="scroller -mx-4 mt-2.5 flex gap-2 px-4">
          {(["all", ...groups] as const).map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-[15px] font-semibold ${
                group === g ? "border-brand bg-brand text-white" : "border-rule bg-white text-ink hover:border-brand"
              }`}
            >
              {g === "all" ? t.allTests : t.groups[g]}
            </button>
          ))}
        </div>
      </div>

      <div className="no-print mt-3 flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-[15px] text-muted">{fmt(t.count, { n: shown.length })}</p>
        <button type="button" onClick={doPrint} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule px-3.5 text-[15px] font-semibold text-brand-dark hover:bg-wash">
          <IconPrint className="size-5" />
          {t.print}
        </button>
      </div>

      {shown.length === 0 && (
        <div className="no-print mt-4 rounded-xl bg-wash p-5">
          <p>{fmt(t.noResults, { q })}</p>
          <a href={waLink(wa, fmt(t.wa.hello, { lab: labName }) + (q ? ` (${q})` : ""))} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-action px-4 font-semibold text-white">
            <IconWhatsApp className="size-5" /> {t.askOnWhatsApp}
          </a>
        </div>
      )}

      <table className="mt-2 w-full border-collapse print:mt-0 print:text-[10pt]">
        <thead className="sr-only print:not-sr-only">
          <tr className="print:border-b-2 print:border-black">
            <th scope="col" className="print:hidden">✓</th>
            <th scope="col" className="text-left">{t.colTest}</th>
            <th scope="col" className="text-right">{t.colPrice}</th>
            <th scope="col" className="text-left">{t.colSample}</th>
            <th scope="col" className="text-left">{t.colFasting}</th>
            <th scope="col" className="text-left">{t.colReport}</th>
            <th scope="col" className="print:hidden">{t.share}</th>
          </tr>
        </thead>
        {groups.map((g) => {
          const rows = tests.filter((x) => x.group === g);
          const any = rows.some(visible);
          return (
            <tbody key={g} className="rate-group" hidden={!any}>
              <tr className="block md:table-row print:table-row">
                <th colSpan={7} scope="colgroup" className="block pb-1 pt-6 text-left text-xl font-bold text-brand-dark md:table-cell print:table-cell print:pt-3 print:text-[11.5pt]">
                  {t.groups[g]}
                </th>
              </tr>
              {rows.map((x) => {
                const on = sel.includes(x.id);
                const share = waLink(null, fmt(t.wa.share, { t: x.name[lang], s: x.short, lab: labName, p: x.price.toLocaleString("en-IN"), url }));
                return (
                  <tr
                    key={x.id}
                    hidden={!visible(x)}
                    className={`rate-row grid grid-cols-[44px_minmax(0,1fr)_auto] items-start border-b border-rule py-2.5 md:table-row md:py-0 print:table-row print:border-[#999] ${on ? "bg-wash" : ""}`}
                  >
                    <td className="pt-0.5 md:py-3 md:pl-1 print:hidden">
                      <input
                        type="checkbox"
                        id={`sel-${x.id}`}
                        checked={on}
                        onChange={() => toggle(x.id)}
                        aria-label={fmt(t.select, { t: x.name[lang] })}
                        className="m-2.5 size-6 cursor-pointer accent-[var(--color-brand)]"
                      />
                    </td>
                    <td className="md:py-3 md:pr-4 print:py-[3pt] print:pr-2">
                      <label htmlFor={`sel-${x.id}`} className="block cursor-pointer">
                        <span className="block text-[17px] font-semibold leading-snug print:inline print:text-[10.5pt]">{x.name[lang]}</span>
                        <span className="block text-[15px] font-semibold text-muted print:inline print:text-[9.5pt] print:before:content-['_·_']">{x.short}</span>
                      </label>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14.5px] text-muted md:hidden print:hidden">
                        <span className="inline-flex items-center gap-1.5">{tubeDot(x)}{t.samples[x.sample]}</span>
                        <span>{fasting(x)}</span>
                        <span>{t.colReport}: {t.report[x.report]}</span>
                        <a href={share} aria-label={fmt(t.shareTest, { t: x.name[lang] })} className="-my-2 ml-auto inline-flex min-h-11 items-center gap-1 px-1 font-semibold text-brand">
                          <IconShare className="size-[18px]" />{t.share}
                        </a>
                      </div>
                    </td>
                    <td className="num pt-0.5 text-right text-xl font-bold text-brand-dark md:py-3 md:pr-4 print:py-[3pt] print:text-[10.5pt] print:text-black">
                      {rupee(x.price)}
                    </td>
                    <td className="hidden md:table-cell md:py-3 md:pr-4 print:table-cell print:py-[3pt]">
                      <span className="inline-flex items-center gap-2 text-[15px]">{tubeDot(x)}<span>{t.samples[x.sample]}<span className="block text-[13px] text-muted print:hidden">{t.tubes[x.sample]}</span></span></span>
                    </td>
                    <td className="hidden text-[15px] md:table-cell md:py-3 md:pr-4 print:table-cell print:py-[3pt]">{fasting(x)}</td>
                    <td className="hidden text-[15px] md:table-cell md:py-3 md:pr-4 print:table-cell print:py-[3pt]">{t.report[x.report]}</td>
                    <td className="hidden md:table-cell md:py-3 print:hidden">
                      <a href={share} aria-label={fmt(t.shareTest, { t: x.name[lang] })} className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[15px] font-semibold text-brand hover:bg-wash">
                        <IconShare className="size-[18px]" />{t.share}
                      </a>
                    </td>
                  </tr>
                );
              })}
              {g === "sonography" && (
                <tr className="block md:table-row print:table-row">
                  <td colSpan={7} className="block py-2 text-[14.5px] font-semibold text-alert md:table-cell print:table-cell print:text-[9pt] print:text-black">{t.sonoNote}</td>
                </tr>
              )}
            </tbody>
          );
        })}
      </table>

      {chosen.length > 0 && (
        <div className="no-print fixed inset-x-0 bottom-16 z-30 border-t-2 border-brand bg-white shadow-[0_-6px_20px_rgba(19,53,94,.12)] md:bottom-0">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
            <p className="flex-1 text-[16px]">
              <span className="font-semibold">{fmt(t.selected, { n: chosen.length })}</span>
              <span className="text-muted"> · {t.total} </span>
              <strong className="num text-xl text-brand-dark">{rupee(total)}</strong>
            </p>
            <button type="button" onClick={() => setSel([])} className="min-h-11 rounded-lg px-3 font-semibold text-muted hover:bg-wash">{t.clear}</button>
            <a href={waLink(wa, listMsg)} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-action px-4 font-semibold text-white">
              <IconWhatsApp className="size-5" />{t.sendList}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
