"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/** A one-time note on demo pages that tells the lab owner this site was made for them. */
export function DemoWelcome({ scope, title, text, look, why, whyHref, close }: {
  scope: string; title: string; text: string; look: string; why: string; whyHref: string; close: string;
}) {
  const [open, setOpen] = useState(false);
  const key = `lab-welcome:${scope || "/"}`;
  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem(key) === "1"; } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- shown once, after the page has painted
    if (!seen) setOpen(true);
  }, [key]);
  const done = () => {
    try { localStorage.setItem(key, "1"); } catch {}
    setOpen(false);
  };
  if (!open) return null;
  return (
    <div role="dialog" aria-labelledby="welcome-title" className="welcome no-print fixed inset-x-3 bottom-20 z-50 mx-auto max-w-md rounded-3xl bg-white p-5 shadow-[0_20px_60px_-10px_rgba(11,31,68,.45)] ring-1 ring-rule md:bottom-6 md:left-auto md:right-6 md:mx-0">
      <button type="button" onClick={done} aria-label={close} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full text-muted hover:bg-page">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden className="size-5"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      <p id="welcome-title" className="pr-10 text-[19px] font-extrabold leading-snug text-ink">{title}</p>
      <p className="mt-2 text-[15.5px] text-muted">{text}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={done} className="min-h-12 flex-1 rounded-full bg-navy px-5 font-bold text-white hover:bg-brand-dark">{look}</button>
        <Link href={whyHref} onClick={done} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border-2 border-brand px-5 font-bold text-brand hover:bg-sky">{why}</Link>
      </div>
    </div>
  );
}
