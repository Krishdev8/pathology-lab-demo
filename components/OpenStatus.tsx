"use client";
import { useEffect, useState } from "react";
import { labStatus, clock, type Status } from "@/lib/hours";
import type { Dict } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";

/** Open or closed right now, in Asia/Kolkata. Rendered after load, since the page itself is static. */
export function OpenStatus({ t, lang, fallback }: { t: Dict; lang: string; fallback: string }) {
  const [s, setS] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setS(labStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  if (!s) return <span className="text-muted">{fallback}</span>;
  if (s.kind === "open")
    return (
      <span className="inline-flex flex-wrap items-center gap-x-2">
        <span className="inline-block size-2.5 rounded-full bg-action" aria-hidden />
        <strong className="font-bold text-action">{t.openNow}</strong>
        <span className="text-muted">{fmt(t.closesAt, { t: clock(s.closes, lang) })}</span>
      </span>
    );
  const day = s.dayOffset === 0 ? t.today : s.dayOffset === 1 ? t.tomorrow : s.nextDay !== null ? t.days[s.nextDay] : "";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <span className="inline-block size-2.5 rounded-full bg-alert" aria-hidden />
      <strong className="font-bold text-alert">{s.holiday ? t.holidayToday : t.closedNow}</strong>
      {s.opens && <span className="text-muted">{fmt(t.opensAt, { d: day, t: clock(s.opens, lang) })}</span>}
    </span>
  );
}
