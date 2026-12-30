import Link from "next/link";
import { pitch } from "@/lib/pitch";
import { DemoWelcome } from "./DemoWelcome";
import type { ReactNode } from "react";
import type { Site } from "@/lib/site";
import { waLink } from "@/lib/site";
import { fmt, formatDate } from "@/lib/i18n";
import { clock } from "@/lib/hours";
import { tests } from "@/lib/data";
import { lab } from "@/lab.config";
import { LangSwitcher } from "./LangSwitcher";
import { OpenStatus } from "./OpenStatus";
import { SelectionBar } from "./SelectionBar";
import { IconList, IconPhone, IconWhatsApp, IconMap } from "./icons";

const pages = ["", "rates", "packages", "home-collection", "about"] as const;
export type PageKey = (typeof pages)[number];

function initials(name: string) {
  return name.split(/\s+/).filter((w) => /^[A-Za-z\u0900-\u097F]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export function Logo({ site, light }: { site: Site; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {lab.logo && !site.isDemoLink ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={lab.logo} alt="" width={44} height={44} className="size-11 rounded-xl object-contain" />
      ) : (
        <span aria-hidden className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand to-navy text-[16px] font-extrabold text-white">
          {initials(site.isDemoLink ? site.name : lab.name.en)}
          <span className="absolute -right-1.5 -top-1.5 size-4 rounded-full bg-gold/90" />
        </span>
      )}
      <span className="leading-tight">
        <span className={`block text-[17px] font-extrabold sm:text-lg ${light ? "text-white" : "text-ink"}`}>{site.name}</span>
        <span className={`block text-[13.5px] font-medium ${light ? "text-white/70" : "text-muted"}`}>{site.area}</span>
      </span>
    </span>
  );
}

export function Shell({ site, page, children }: { site: Site; page: PageKey | "for-you"; children: ReactNode }) {
  const p = pitch[site.lang];
  const { t, base, lang } = site;
  const labels: Record<PageKey, string> = {
    "": t.nav.home, rates: t.nav.rates, packages: t.nav.packages, "home-collection": t.nav.collection, about: t.nav.about,
  };
  const shown = pages.filter((p) => p !== "home-collection" || lab.services.homeCollection);
  const hello = fmt(t.wa.hello, { lab: site.name });
  const mon = lab.timings[1];
  const items = tests.map((x) => ({ id: x.id, name: x.name[lang], short: x.short, price: x.price }));
  const navLink = (p: PageKey, cls: string, active: string) => (
    <Link key={p} href={`${base}/${p ? p + "/" : ""}`} aria-current={p === page ? "page" : undefined} className={`${cls} ${p === page ? active : ""}`}>
      {labels[p]}
    </Link>
  );
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:p-3">{t.skip}</a>

      <div className="no-print hidden bg-navy text-[14px] text-white/85 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
          <span className="[&_strong]:text-[#6ee7b7] [&_.text-alert]:text-[#fca5a5] [&_.text-muted]:text-white/70 [&_.bg-action]:bg-[#6ee7b7]">
            <OpenStatus t={t} lang={lang} fallback={mon ? `${clock(mon.open, lang)} – ${clock(mon.close, lang)}` : ""} />
          </span>
          <span className="flex items-center gap-5">
            {site.phone && (
              <a href={`tel:+${site.phone}`} className="num inline-flex items-center gap-1.5 hover:text-white"><IconPhone className="size-4" />{site.phoneDisplay}</a>
            )}
            <a href={waLink(site.wa, hello)} className="inline-flex items-center gap-1.5 hover:text-white"><IconWhatsApp className="size-4" />{t.whatsapp}</a>
          </span>
        </div>
      </div>

      <header className="no-print relative z-30 border-b border-rule bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href={`${base}/`} className="flex min-h-11 flex-1 items-center xl:flex-none">
            <Logo site={site} />
          </Link>
          <nav aria-label={t.menu} className="hidden flex-1 justify-center gap-0.5 xl:flex">
            {shown.map((p) => navLink(p, "whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-semibold text-muted hover:bg-page hover:text-ink", "bg-sky !text-brand-dark"))}
          </nav>
          <LangSwitcher lang={lang} root={site.root} page={page} label={t.langLabel} />
          <a href={waLink(site.wa, hello)} className="hidden min-h-11 items-center gap-2 rounded-full bg-action px-4 text-[15px] font-bold text-white hover:brightness-110 md:inline-flex">
            <IconWhatsApp className="size-5" /><span className="xl:hidden 2xl:inline">{t.bookWhatsApp}</span><span className="hidden xl:inline 2xl:hidden">{t.whatsapp}</span>
          </a>
        </div>
        <nav aria-label={t.menu} className="xl:hidden">
          <div className="scroller mx-auto flex max-w-6xl gap-1 px-2 pb-2">
            {shown.map((p) => navLink(p, "flex min-h-11 shrink-0 items-center rounded-full px-3.5 text-[15px] font-semibold text-muted hover:bg-page", "bg-sky !text-brand-dark"))}
          </div>
        </nav>
      </header>

      <main id="main" className="pb-28 md:pb-10">{children}</main>

      <footer className="no-print bg-navy text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo site={site} light />
            <p className="mt-4 text-[15px] text-white/75">{lab.tagline[lang]}</p>
          </div>
          <div>
            <p className="font-bold">{t.quickLinks}</p>
            <ul className="mt-3 grid gap-2 text-[15px] text-white/80">
              {shown.map((p) => <li key={p}><Link href={`${base}/${p ? p + "/" : ""}`} className="hover:text-white">{labels[p]}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="font-bold">{t.timings}</p>
            <ul className="num mt-3 grid gap-1.5 text-[15px] text-white/80">
              {[1, 0].map((d) => {
                const h = lab.timings[d];
                return <li key={d}>{d === 1 ? `${t.days[1]} – ${t.days[6]}` : t.days[0]}: {h ? `${clock(h.open, lang)} – ${clock(h.close, lang)}` : t.closed}</li>;
              })}
            </ul>
          </div>
          <div>
            <p className="font-bold">{t.contactTitle}</p>
            <ul className="mt-3 grid gap-2 text-[15px] text-white/80">
              {site.phoneDisplay && <li className="num"><a href={`tel:+${site.phone}`} className="inline-flex items-center gap-2 hover:text-white"><IconPhone className="size-4" />{site.phoneDisplay}</a></li>}
              <li><a href={waLink(site.wa, hello)} className="inline-flex items-center gap-2 hover:text-white"><IconWhatsApp className="size-4" />{t.whatsapp}</a></li>
              <li className="flex gap-2"><IconMap className="mt-1 size-4 shrink-0" /><span>{site.isDemoLink ? site.area : lab.address[lang]}</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-5 text-[13.5px] text-white/60">
            <p>{t.footNoAdvice}</p>
            <p>{t.footRates} · {fmt(t.ratesUpdated, { d: formatDate(lab.ratesUpdated, lang) })}</p>
          </div>
        </div>
      </footer>

      <SelectionBar scope={site.root} items={items} t={t} labName={site.name} wa={site.wa} />

      {site.demo && (
        <p role="note" className="demo-label no-print fixed left-1/2 z-40 max-w-[calc(100vw-24px)] -translate-x-1/2 truncate whitespace-nowrap rounded-full border border-[#e9c46a] bg-[#fff7dc] text-[13px] font-semibold text-[#5c4300] shadow-sm md:left-4 md:translate-x-0">
          {page === "for-you" ? (
            <span className="block px-3.5 py-1">{t.demoLabel}</span>
          ) : (
            <Link href={`${base}/for-you/`} className="block px-3.5 py-1 hover:bg-[#ffefb8]">
              {t.demoLabel} · <span className="underline underline-offset-2">{p.pillCta}</span>
            </Link>
          )}
        </p>
      )}
      {site.demo && page !== "for-you" && (
        <DemoWelcome
          scope={site.root}
          title={site.isDemoLink ? fmt(p.welcomeTitle, { lab: site.name }) : p.welcomeTitleAny}
          text={p.welcomeText}
          look={p.welcomeLook}
          why={p.welcomeWhy}
          whyHref={`${base}/for-you/`}
          close={p.close}
        />
      )}

      <nav aria-label={t.menu} className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-rule bg-white/95 backdrop-blur md:hidden">
        {site.phone ? (
          <a href={`tel:+${site.phone}`} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13.5px] font-bold text-ink">
            <IconPhone className="size-6 text-brand" />{t.call}
          </a>
        ) : (
          <Link href={`${base}/about/`} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13.5px] font-bold text-ink">
            <IconPhone className="size-6 text-brand" />{t.call}
          </Link>
        )}
        <a href={waLink(site.wa, hello)} className="m-1.5 flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-action text-[13.5px] font-bold text-white">
          <IconWhatsApp className="size-6" />{t.whatsapp}
        </a>
        <Link href={`${base}/rates/`} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13.5px] font-bold text-ink">
          <IconList className="size-6 text-brand" />{t.rates}
        </Link>
      </nav>
    </>
  );
}
