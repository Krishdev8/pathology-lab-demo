import Link from "next/link";
import type { ReactNode } from "react";
import type { Site } from "@/lib/site";
import { waLink } from "@/lib/site";
import { fmt } from "@/lib/i18n";
import { lab } from "@/lab.config";
import { LangSwitcher } from "./LangSwitcher";
import { IconList, IconPhone, IconWhatsApp } from "./icons";

const pages = ["", "rates", "packages", "home-collection", "about"] as const;
export type PageKey = (typeof pages)[number];

function initials(name: string) {
  return name.split(/\s+/).filter((w) => /^[A-Za-z\u0900-\u097F]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export function Shell({ site, page, children }: { site: Site; page: PageKey; children: ReactNode }) {
  const { t, base } = site;
  const labels: Record<PageKey, string> = {
    "": t.nav.home, rates: t.nav.rates, packages: t.nav.packages, "home-collection": t.nav.collection, about: t.nav.about,
  };
  const shown = pages.filter((p) => p !== "home-collection" || lab.services.homeCollection);
  const hello = fmt(t.wa.hello, { lab: site.name });
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:p-3">
        {t.skip}
      </a>
      <header className="no-print sticky top-0 z-30 border-b border-rule bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
          <Link href={`${base}/`} className="flex min-h-11 flex-1 items-center gap-3">
            {lab.logo && !site.isDemoLink ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={lab.logo} alt="" width={44} height={44} className="size-11 rounded-lg object-contain" />
            ) : (
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand text-[17px] font-extrabold tracking-wide text-white">
                {initials(site.isDemoLink ? site.name : lab.name.en)}
              </span>
            )}
            <span className="leading-tight">
              <span className="block text-[17px] font-bold text-ink sm:text-lg">{site.name}</span>
              <span className="block text-sm text-muted">{site.area}</span>
            </span>
          </Link>
          <LangSwitcher lang={site.lang} root={site.root} page={page} label={t.langLabel} />
        </div>
        <nav aria-label={t.menu} className="mx-auto max-w-6xl">
          <ul className="scroller flex gap-1 px-2 pb-1.5">
            {shown.map((p) => (
              <li key={p} className="shrink-0">
                <Link
                  href={`${base}/${p ? p + "/" : ""}`}
                  aria-current={p === page ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-md px-3 text-[15px] font-semibold ${
                    p === page ? "bg-wash text-brand-dark" : "text-muted hover:bg-wash hover:text-ink"
                  }`}
                >
                  {labels[p]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" className="pb-24 md:pb-0">{children}</main>

      <footer className="no-print bg-brand-dark text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2">
          <div>
            <p className="text-xl font-bold">{site.name}</p>
            <p className="text-white/80">{site.area}</p>
            {site.phoneDisplay && <p className="num mt-3 text-lg">{site.phoneDisplay}</p>}
          </div>
          <div className="text-[15px] text-white/80 sm:text-right">
            <p>{t.footNoAdvice}</p>
            <p className="mt-1">{t.footRates}</p>
          </div>
        </div>
      </footer>

      {site.demo && (
        <p
          role="note"
          className="no-print fixed bottom-[76px] left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e2c46c] bg-[#fff6d9] px-3.5 py-1 text-[13px] font-semibold text-[#5c4300] shadow-sm md:bottom-4 md:left-4 md:translate-x-0"
        >
          {t.demoLabel}
        </p>
      )}

      <nav aria-label={t.menu} className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-rule bg-white md:hidden">
        {site.phone ? (
          <a href={`tel:+${site.phone}`} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[14px] font-semibold text-ink">
            <IconPhone className="size-6 text-brand" />
            {t.call}
          </a>
        ) : (
          <Link href={`${base}/about/`} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[14px] font-semibold text-ink">
            <IconPhone className="size-6 text-brand" />
            {t.call}
          </Link>
        )}
        <a href={waLink(site.wa, hello)} className="flex min-h-16 flex-col items-center justify-center gap-0.5 bg-action text-[14px] font-semibold text-white">
          <IconWhatsApp className="size-6" />
          {t.whatsapp}
        </a>
        <Link href={`${base}/rates/`} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[14px] font-semibold text-ink">
          <IconList className="size-6 text-brand" />
          {t.rates}
        </Link>
      </nav>
    </>
  );
}
