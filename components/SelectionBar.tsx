"use client";
import { useSelection } from "@/lib/selection";
import { fmt, rupee, type Dict } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { IconWhatsApp } from "./icons";

type Item = { id: string; name: string; short: string; price: number };

/** Shows on every page once a test is added: count, total and one tap to send the list on WhatsApp. */
export function SelectionBar({ scope, items, t, labName, wa }: { scope: string; items: Item[]; t: Dict; labName: string; wa: string | null }) {
  const sel = useSelection(scope);
  const chosen = items.filter((x) => sel.ids.includes(x.id));
  if (!chosen.length) return null;
  const total = chosen.reduce((a, x) => a + x.price, 0);
  const msg = [
    fmt(t.wa.list, { lab: labName }),
    ...chosen.map((x, i) => `${i + 1}. ${x.name} (${x.short}): ${rupee(x.price)}`),
    `${t.total}: ${rupee(total)}`,
    t.wa.listEnd,
  ].join("\n");
  return (
    <div className="sel-bar no-print fixed inset-x-0 bottom-16 z-30 px-3 pb-2 md:bottom-4">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-navy px-4 py-3 text-white shadow-[0_12px_40px_rgba(11,31,68,.35)]">
        <p className="flex-1 text-[16px] leading-tight">
          <span className="block text-[14px] text-white/75">{fmt(t.selected, { n: chosen.length })}</span>
          <strong className="num text-[22px]">{rupee(total)}</strong>
        </p>
        <button type="button" onClick={sel.clear} className="min-h-11 rounded-full px-3 font-semibold text-white/80 hover:bg-white/10">{t.clear}</button>
        <a href={waLink(wa, msg)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-action px-5 font-bold text-white hover:brightness-110">
          <IconWhatsApp className="size-5" />{t.sendList}
        </a>
      </div>
    </div>
  );
}
