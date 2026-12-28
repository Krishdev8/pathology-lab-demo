"use client";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { waLink } from "@/lib/site";
import { IconWhatsApp } from "./icons";

type Errors = Partial<Record<"name" | "area" | "date" | "slot", string>>;

const todayIST = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/** Nothing is stored or sent by the site: submitting only opens WhatsApp with the message filled in. */
export function CollectionForm({ t, labName, wa }: { t: Dict; labName: string; wa: string | null }) {
  const [v, setV] = useState({ name: "", area: "", date: "", slot: "", tests: "" });
  const [err, setErr] = useState<Errors>({});
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const x: Errors = {};
    if (!v.name.trim()) x.name = t.errName;
    if (!v.area.trim()) x.area = t.errArea;
    if (!v.date) x.date = t.errDate;
    else if (v.date < todayIST()) x.date = t.errPast;
    if (!v.slot) x.slot = t.errSlot;
    setErr(x);
    const first = Object.keys(x)[0];
    if (first) {
      document.getElementById(`hc-${first}`)?.focus();
      return;
    }
    const msg = [
      fmt(t.wa.collection, { lab: labName }),
      `${t.waName}: ${v.name.trim()}`,
      `${t.waArea}: ${v.area.trim()}`,
      `${t.waDate}: ${v.date.split("-").reverse().join("-")}`,
      `${t.waTime}: ${v.slot}`,
      v.tests.trim() ? `${t.waTests}: ${v.tests.trim()}` : "",
    ].filter(Boolean).join("\n");
    window.location.href = waLink(wa, msg);
  };

  const field = "mt-1.5 h-13 w-full rounded-xl border-2 bg-white px-3.5 text-[17px] outline-none focus:border-brand";
  const msg = (k: keyof Errors) =>
    err[k] ? <p id={`hc-${k}-err`} className="mt-1 text-[15px] font-semibold text-alert">{err[k]}</p> : null;
  const aria = (k: keyof Errors) => ({ "aria-invalid": !!err[k] || undefined, "aria-describedby": err[k] ? `hc-${k}-err` : undefined });

  return (
    <form noValidate onSubmit={submit} className="grid gap-4">
      <div>
        <label htmlFor="hc-name" className="font-semibold">{t.formName}</label>
        <input id="hc-name" autoComplete="name" value={v.name} onChange={set("name")} className={`${field} ${err.name ? "border-alert" : "border-rule"}`} {...aria("name")} />
        {msg("name")}
      </div>
      <div>
        <label htmlFor="hc-area" className="font-semibold">{t.formArea}</label>
        <input id="hc-area" autoComplete="address-level3" value={v.area} onChange={set("area")} className={`${field} ${err.area ? "border-alert" : "border-rule"}`} {...aria("area")} />
        {msg("area")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hc-date" className="font-semibold">{t.formDate}</label>
          <input id="hc-date" type="date" value={v.date} onChange={set("date")} className={`${field} ${err.date ? "border-alert" : "border-rule"}`} {...aria("date")} />
          {msg("date")}
        </div>
        <div>
          <label htmlFor="hc-slot" className="font-semibold">{t.formSlot}</label>
          <select id="hc-slot" value={v.slot} onChange={set("slot")} className={`${field} ${err.slot ? "border-alert" : "border-rule"}`} {...aria("slot")}>
            <option value="">{t.chooseSlot}</option>
            {t.slots.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {msg("slot")}
        </div>
      </div>
      <div>
        <label htmlFor="hc-tests" className="font-semibold">{t.formTests}</label>
        <input id="hc-tests" value={v.tests} onChange={set("tests")} placeholder={t.formTestsHint} className={`${field} border-rule`} />
      </div>
      <button type="submit" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-action px-5 text-lg font-semibold text-white">
        <IconWhatsApp className="size-6" />{t.send}
      </button>
      <p className="text-[15px] text-muted">{t.privacy}</p>
    </form>
  );
}
