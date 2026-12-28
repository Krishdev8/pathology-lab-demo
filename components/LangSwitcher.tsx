"use client";
import Link from "next/link";
import type { Lang } from "@/lab.config";

const langs: Lang[] = ["en", "hi", "mr"];
const short: Record<Lang, string> = { en: "EN", hi: "हिंदी", mr: "मराठी" };
const full: Record<Lang, string> = { en: "English", hi: "हिंदी", mr: "मराठी" };

/** Visible switcher; remembers the choice so the root URL opens in it next time. */
export function LangSwitcher({ lang, root, page, label }: { lang: Lang; root: string; page: string; label: string }) {
  return (
    <nav aria-label={label} className="flex rounded-full border border-rule bg-page p-1">
      {langs.map((l) => (
        <Link
          key={l}
          href={`${root}/${l}/${page ? page + "/" : ""}`}
          hrefLang={l}
          lang={l}
          aria-label={full[l]}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => { try { localStorage.setItem("lang", l); } catch {} }}
          className={`flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-[14.5px] font-bold ${
            l === lang ? "bg-white text-brand-dark shadow-sm" : "text-muted hover:text-ink"
          }`}
        >
          {short[l]}
        </Link>
      ))}
    </nav>
  );
}
