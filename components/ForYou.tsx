import Link from "next/link";
import { testById } from "@/lib/data";
import { fmt, rupee } from "@/lib/i18n";
import { pitch } from "@/lib/pitch";
import { waLink, type Site } from "@/lib/site";
import type { Test } from "@/lib/schema";
import { Shell } from "./Shell";
import {
  IconArrow, IconCheck, IconClock, IconHome, IconLang, IconPhone, IconPrint, IconRupee, IconSearch, IconWhatsApp,
} from "./icons";

const wrap = "mx-auto max-w-6xl px-4";
const h2 = "text-[28px] font-extrabold leading-[1.15] text-ink sm:text-[36px]";

const IconX = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/** A phone showing the two messages the website writes for a patient. */
function Inbox({ site }: { site: Site }) {
  const { t } = site;
  const p = pitch[site.lang];
  const picks = ["cbc", "tft", "vitd"].map((id) => testById.get(id)).filter((x): x is Test => !!x);
  const list = [
    fmt(t.wa.list, { lab: site.name }),
    ...picks.map((x, i) => `${i + 1}. ${x.name[site.lang]} (${x.short}): ${rupee(x.price)}`),
    `${t.total}: ${rupee(picks.reduce((a, x) => a + x.price, 0))}`,
    t.wa.listEnd,
  ].join("\n");
  const visit = [
    fmt(t.wa.collection, { lab: site.name }),
    `${t.waName}: ${p.inboxName}`,
    `${t.waArea}: ${p.inboxArea}`,
    `${t.waDate}: ${p.inboxDate}`,
    `${t.waTime}: ${t.slots[0]}`,
  ].join("\n");
  const bubble = (text: string) => (
    <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-[14px] leading-snug text-ink shadow-sm">
      <p className="whitespace-pre-line">{text}</p>
      <p className="mt-1 text-right text-[11.5px] text-muted">{p.inboxNow}</p>
    </div>
  );
  return (
    <figure className="mx-auto w-full max-w-[360px]">
      <div className="overflow-hidden rounded-[36px] border-[10px] border-[#0a1426] bg-[#0a1426] shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)]">
        <div className="flex items-center gap-3 bg-action px-4 py-3 text-white">
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-white/20 text-[15px] font-bold">{p.inboxName.slice(0, 1)}</span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold">{p.inboxName}</span>
            <span className="block text-[12.5px] text-white/80">{p.inboxPatient}</span>
          </span>
          <IconWhatsApp className="ml-auto size-5 opacity-80" />
        </div>
        <div className="grid gap-3 bg-[#e8eef7] px-3 py-4">
          {bubble(list)}
          {bubble(visit)}
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[15px] text-white/80">{p.inboxTitle}</figcaption>
    </figure>
  );
}

function GetButton({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a href={href} className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-action px-6 text-[17px] font-bold text-white hover:brightness-110 ${className}`}>
      <IconWhatsApp className="size-6" />{label}
    </a>
  );
}

export function ForYouPage({ site }: { site: Site }) {
  const { lang, base, root } = site;
  const p = pitch[lang];
  const named = site.isDemoLink;
  const get = waLink(site.wa, named ? fmt(p.waGet, { lab: site.name }) : p.waGetAny);
  const featureIcons = [IconLang, IconSearch, IconWhatsApp, IconHome, IconRupee, IconClock, IconPrint, IconPhone];
  const tries = [
    `${root}/mr/rates/?q=${encodeURIComponent("साखर")}`,
    `${base}/rates/`,
    `${base}/home-collection/`,
    `${root}/hi/`,
  ];

  return (
    <Shell site={site} page="for-you">
      <section className="hero-field relative overflow-hidden text-white">
        <div aria-hidden className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className={`${wrap} relative grid items-center gap-12 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:py-16`}>
          <div>
            <h1 className="text-balance text-[34px] font-extrabold leading-[1.08] sm:text-[48px] lg:text-[54px]">
              {named ? fmt(p.heroTitle, { lab: site.name }) : p.heroTitleAny}
            </h1>
            <p className="mt-5 max-w-[36rem] text-[18px] text-white/80">{p.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GetButton href={get} label={p.ctaGet} />
              <Link href={`${base}/`} className="inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-6 text-[17px] font-bold text-navy hover:bg-sky">
                {p.ctaSee}<IconArrow className="size-5" />
              </Link>
            </div>
            <p className="mt-6 max-w-[34rem] text-[15px] text-white/70">{p.inboxText}</p>
          </div>
          <Inbox site={site} />
        </div>
      </section>

      <section className={`${wrap} grid gap-4 py-16 md:grid-cols-2`}>
        <div className="rounded-3xl border border-rule bg-white p-6 sm:p-8">
          <h2 className="text-[24px] font-extrabold text-muted">{p.beforeTitle}</h2>
          <ul className="mt-5 grid gap-4">
            {p.before.map((x) => (
              <li key={x} className="flex gap-3 text-[16.5px] text-muted">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#fde8e8] text-alert"><IconX className="size-4" /></span>{x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-navy p-6 text-white shadow-card sm:p-8">
          <h2 className="text-[24px] font-extrabold">{p.afterTitle}</h2>
          <ul className="mt-5 grid gap-4">
            {p.after.map((x) => (
              <li key={x} className="flex gap-3 text-[16.5px] font-semibold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#6ee7b7] text-navy"><IconCheck className="size-4" /></span>{x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-page py-16">
        <div className={wrap}>
          <h2 className={`${h2} max-w-2xl`}>{p.featuresTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.features.map(([title, text], i) => {
              const Icon = featureIcons[i];
              return (
                <li key={title} className="rounded-3xl bg-white p-6 shadow-card">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sky text-brand"><Icon className="size-6" /></span>
                  <h3 className="mt-4 text-[18px] font-extrabold leading-snug">{title}</h3>
                  <p className="mt-1.5 text-[15.5px] text-muted">{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-16`}>
        <h2 className={h2}>{p.tryTitle}</h2>
        <p className="mt-2 text-[17px] text-muted">{p.tryText}</p>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {p.tries.map((label, i) => (
            <li key={label}>
              <Link href={tries[i]} className="group flex h-full items-center gap-4 rounded-2xl border border-rule bg-white p-5 hover:border-brand hover:bg-sky/40">
                <span className="num grid size-11 shrink-0 place-items-center rounded-full bg-brand text-[18px] font-extrabold text-white">{i + 1}</span>
                <span className="flex-1 text-[16.5px] font-bold leading-snug">{label}</span>
                <IconArrow className="size-5 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} grid gap-4 pb-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]`}>
        <div className="rounded-3xl bg-sky p-6 sm:p-8">
          <h2 className="text-[26px] font-extrabold">{p.stepsTitle}</h2>
          <ol className="mt-5 grid gap-4">
            {p.steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="num grid size-10 shrink-0 place-items-center rounded-full bg-navy font-extrabold text-white">{i + 1}</span>
                <span className="pt-1.5 text-[17px] font-semibold leading-snug">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-3xl border-2 border-dashed border-rule p-6 sm:p-8">
          <h2 className="text-[22px] font-extrabold">{p.noteTitle}</h2>
          <p className="mt-3 text-[16px] text-muted">{p.note}</p>
        </div>
      </section>

      <section className={`${wrap} pb-12`}>
        <div className="hero-field relative overflow-hidden rounded-[32px] px-6 py-10 text-center text-white sm:py-14">
          <div aria-hidden className="dot-grid absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-balance text-[30px] font-extrabold leading-tight sm:text-[40px]">
              {named ? fmt(p.endTitle, { lab: site.name }) : p.endTitleAny}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[17px] text-white/80">{p.endText}</p>
            <GetButton href={get} label={p.ctaGet} className="mt-7" />
          </div>
        </div>
      </section>
    </Shell>
  );
}
