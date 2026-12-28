import Link from "next/link";
import type { ReactNode } from "react";
import { lab } from "@/lab.config";
import { activeGroups, packages, testById, tests } from "@/lib/data";
import { dicts, fmt, formatDate, rupee } from "@/lib/i18n";
import { clock } from "@/lib/hours";
import { haystack } from "@/lib/search";
import { reportTimes, type Group, type Test } from "@/lib/schema";
import { waLink, type Site } from "@/lib/site";
import { Shell } from "./Shell";
import { TubeRack } from "./TubeRack";
import { OpenStatus } from "./OpenStatus";
import { HomeSearch } from "./HomeSearch";
import { RateTable } from "./RateTable";
import { CollectionForm } from "./CollectionForm";
import { AddButton } from "./AddButton";
import { GroupIcon } from "./GroupIcon";
import {
  IconArrow, IconCalendar, IconCheck, IconChevron, IconClock, IconHome, IconImage, IconLang, IconMap,
  IconPhone, IconRupee, IconUser, IconWhatsApp,
} from "./icons";

const wrap = "mx-auto max-w-6xl px-4";
const h2 = "text-[28px] font-extrabold leading-[1.15] text-ink sm:text-[36px]";

/** Keeps hyphenated words such as X-ray on one line. */
function noBreak(text: string) {
  return text.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

function monRange(site: Site) {
  const mon = lab.timings[1];
  return mon ? `${clock(mon.open, site.lang)} – ${clock(mon.close, site.lang)}` : "";
}

function SectionHead({ title, intro, action }: { title: string; intro?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="max-w-2xl">
        <h2 className={h2}>{title}</h2>
        {intro && <p className="mt-2 text-[17px] text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

function WaButton({ site, text, label, big, className = "" }: { site: Site; text: string; label: string; big?: boolean; className?: string }) {
  return (
    <a href={waLink(site.wa, text)} className={`inline-flex items-center justify-center gap-2 rounded-full bg-action font-bold text-white hover:brightness-110 ${big ? "min-h-14 px-6 text-[17px]" : "min-h-12 px-5"} ${className}`}>
      <IconWhatsApp className={big ? "size-6" : "size-5"} />{label}
    </a>
  );
}

function TubeDot({ t }: { t: Test }) {
  return (
    <span
      aria-hidden
      className="inline-block size-3 shrink-0 rounded-full ring-1 ring-black/20"
      style={{ background: t.sample === "none" ? "#fff" : `var(--color-tube-${t.sample})` }}
    />
  );
}

function TestCard({ site, x }: { site: Site; x: Test }) {
  const { t, lang } = site;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-rule bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky text-brand"><GroupIcon group={x.group} className="size-6" /></span>
        <span className="rounded-full bg-page px-2.5 py-1 text-[13px] font-bold text-brand-dark">{x.short}</span>
      </div>
      <h3 className="mt-4 text-[18px] font-bold leading-snug">{x.name[lang]}</h3>
      <ul className="mt-2 grid gap-1 text-[14.5px] text-muted">
        <li className="flex items-center gap-2"><TubeDot t={x} />{t.samples[x.sample]} · {x.fasting ? fmt(t.fastingHours, { n: x.fasting }) : t.noFasting}</li>
        <li className="flex items-center gap-2"><IconClock className="size-4 text-brand" />{fmt(t.reportIn, { t: t.report[x.report] })}</li>
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="num text-[24px] font-extrabold text-ink">{rupee(x.price)}</span>
        <AddButton id={x.id} scope={site.root} add={t.add} added={t.added} label={x.name[lang]} />
      </div>
    </article>
  );
}

function PackageCard({ site, p, featured }: { site: Site; p: (typeof packages)[number]; featured?: boolean }) {
  const { t, lang } = site;
  const list = p.tests.map((id) => testById.get(id)).filter((x): x is Test => !!x);
  const sum = list.reduce((a, x) => a + x.price, 0);
  const groups = [...new Set(list.map((x) => x.group))];
  const slowest = list.reduce((a, x) => Math.max(a, reportTimes.indexOf(x.report)), 0);
  return (
    <article className={`relative flex h-full flex-col rounded-3xl p-6 shadow-card ${featured ? "bg-navy text-white" : "border border-rule bg-white"}`}>
      {sum > p.price && (
        <span className={`absolute right-5 top-5 rounded-full px-3 py-1 text-[13px] font-bold ${featured ? "bg-gold text-navy" : "bg-[#fff3d6] text-[#7a4a00]"}`}>
          {fmt(t.save, { p: (sum - p.price).toLocaleString("en-IN") })}
        </span>
      )}
      <h3 className="pr-24 text-[20px] font-extrabold leading-snug">{p.name[lang]}</h3>
      <p className={`mt-1 text-[15px] ${featured ? "text-white/75" : "text-muted"}`}>{p.suits[lang]}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {groups.slice(0, 5).map((g) => (
          <li key={g} className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13.5px] font-semibold ${featured ? "bg-white/10 text-white" : "bg-sky text-brand-dark"}`}>
            <GroupIcon group={g} className="size-4" />{t.groups[g]}
          </li>
        ))}
        {groups.length > 5 && <li className={`rounded-full px-2.5 py-1 text-[13.5px] font-semibold ${featured ? "bg-white/10" : "bg-sky text-brand-dark"}`}>+{groups.length - 5}</li>}
      </ul>
      <p className={`mt-4 text-[14.5px] ${featured ? "text-white/75" : "text-muted"}`}>
        {fmt(t.includes, { n: list.length })}: {list.map((x) => x.short).join(", ")}
      </p>
      <p className={`mt-1 flex items-center gap-2 text-[14.5px] ${featured ? "text-white/75" : "text-muted"}`}>
        <IconClock className="size-4" />{fmt(t.reportIn, { t: t.report[reportTimes[slowest]] })}
      </p>
      <div className="mt-auto pt-6">
        <p className="num text-[34px] font-extrabold leading-none">{rupee(p.price)}</p>
        {sum > p.price && <p className={`num mt-1 text-[14px] ${featured ? "text-white/70" : "text-muted"}`}>{fmt(t.separately, { p: sum.toLocaleString("en-IN") })}</p>}
        <WaButton site={site} className="mt-4 w-full" label={t.askPackage} text={fmt(t.wa.pkg, { lab: site.name, p: p.name[lang], price: p.price.toLocaleString("en-IN") })} />
      </div>
    </article>
  );
}

function Timings({ site }: { site: Site }) {
  const { t, lang } = site;
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <div className="rounded-3xl border border-rule bg-white p-6 shadow-card">
      <h2 className="flex items-center gap-2 text-[22px] font-extrabold"><IconClock className="size-6 text-brand" />{t.timings}</h2>
      <table className="mt-3 w-full text-[16px]">
        <tbody>
          {order.map((d) => {
            const h = lab.timings[d];
            return (
              <tr key={d} className="border-b border-rule last:border-0">
                <th scope="row" className="py-2.5 text-left font-semibold">{t.days[d]}</th>
                <td className="num py-2.5 text-right">{h ? `${clock(h.open, lang)} – ${clock(h.close, lang)}` : <span className="font-semibold text-alert">{t.closed}</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {lab.holidays.length > 0 && <p className="mt-3 text-[14.5px] text-muted">{t.holidays}: {lab.holidays.map((d) => formatDate(d, lang)).join(", ")}</p>}
    </div>
  );
}

function mapHref(site: Site) {
  return site.isDemoLink ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.area)}` : lab.mapLink;
}

function Contact({ site }: { site: Site }) {
  const { t, lang } = site;
  return (
    <div className="flex flex-col rounded-3xl bg-sky p-6">
      <h2 className="flex items-center gap-2 text-[22px] font-extrabold"><IconMap className="size-6 text-brand" />{t.address}</h2>
      <p className="mt-3 text-[17px] font-medium">{site.isDemoLink ? site.area : lab.address[lang]}</p>
      <div className="mt-auto grid gap-2 pt-6 sm:grid-cols-2">
        <a href={mapHref(site)} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 font-bold text-brand-dark shadow-sm hover:bg-page">
          <IconMap className="size-5" />{t.openMaps}
        </a>
        {site.phone && (
          <a href={`tel:+${site.phone}`} className="num inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 font-bold text-ink shadow-sm hover:bg-page">
            <IconPhone className="size-5 text-brand" />{site.phoneDisplay}
          </a>
        )}
      </div>
    </div>
  );
}

function jsonLd(site: Site) {
  if (!site.indexable) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "DiagnosticLab"],
    name: lab.name.en,
    telephone: "+" + lab.phone,
    url: `${lab.siteUrl}/${site.lang}/`,
    address: { "@type": "PostalAddress", streetAddress: lab.address.en, addressLocality: lab.geo.city, addressRegion: lab.geo.region, postalCode: lab.geo.postalCode, addressCountry: lab.geo.country },
    hasMap: lab.mapLink,
    openingHoursSpecification: lab.timings.flatMap((h, d) =>
      h ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]}`, opens: h.open, closes: h.close }] : [],
    ),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Hero({ site }: { site: Site }) {
  const { t, lang, base } = site;
  const quick: [string, string][] = [["CBC", "CBC"], [t.groups.sugar, "sugar"], [t.groups.thyroid, "thyroid"], [t.groups.vitamins, "vitamin"], [t.groups.xray, "x-ray"]];
  return (
    <section className="hero-field relative overflow-hidden text-white">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className={`${wrap} relative grid items-center gap-10 pb-24 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:pb-28 lg:pt-16`}>
        <div>
          <p className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1.5 text-[15px] ring-1 ring-white/15 [&_strong]:text-[#6ee7b7] [&_.text-alert]:text-[#fca5a5] [&_.text-muted]:text-white/75 [&_.bg-action]:bg-[#6ee7b7] [&_.bg-alert]:bg-[#fca5a5]">
            <OpenStatus t={t} lang={lang} fallback={monRange(site)} />
          </p>
          <h1 className="mt-5 text-balance text-[36px] font-extrabold leading-[1.06] sm:text-[50px] lg:text-[56px]">{noBreak(fmt(t.heroTitle, { area: site.area }))}</h1>
          <p className="mt-4 max-w-[36rem] text-[18px] text-white/80">{lab.tagline[lang]}</p>
          <div className="mt-7 max-w-xl">
            <HomeSearch action={`${base}/rates/`} label={t.searchLabel} placeholder={t.searchPlaceholder} button={t.search} />
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[14.5px]">
              <span className="text-white/70">{t.quickSearch}:</span>
              {quick.map(([label, q]) => (
                <Link key={q} href={`${base}/rates/?q=${encodeURIComponent(q)}`} className="inline-flex min-h-9 items-center rounded-full bg-white/10 px-3 font-semibold ring-1 ring-white/15 hover:bg-white/20">{label}</Link>
              ))}
            </div>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`${base}/rates/`} className="inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-6 text-[17px] font-bold text-navy hover:bg-sky">
              {t.seeRates}<IconArrow className="size-5" />
            </Link>
            <WaButton big site={site} label={t.whatsappUs} text={fmt(t.wa.hello, { lab: site.name })} />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="rounded-[32px] bg-gradient-to-b from-[#eef4ff] to-[#dce8fb] px-6 pb-16 pt-12 shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/30">
            <TubeRack className="mx-auto w-full max-w-[420px]" labels={["CBC", t.groups.sugar, t.groups.thyroid, "PT INR", t.samples.urine]} />
          </div>
          <div className="float-card float-a absolute -left-2 top-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink sm:-left-8">
            <span className="grid size-10 place-items-center rounded-full bg-[#dcfce7] text-action"><IconCheck className="size-5" /></span>
            <span className="leading-tight">
              <span className="block text-[15px] font-bold">{t.cardReport}</span>
              <span className="block text-[13px] text-muted">{t.cardReportSub}</span>
            </span>
          </div>
          {lab.services.homeCollection && (
            <div className="float-card float-b absolute -bottom-10 -right-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink sm:-right-6">
              <span className="grid size-10 place-items-center rounded-full bg-sky text-brand"><IconHome className="size-5" /></span>
              <span className="leading-tight">
                <span className="block text-[15px] font-bold">{t.cardVisit}</span>
                <span className="block text-[13px] text-muted">{t.cardVisitSub}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function TrustStrip({ site }: { site: Site }) {
  const { t } = site;
  const sevenDays = lab.timings.every(Boolean);
  const items = [
    { icon: <IconHome className="size-6" />, text: t.trust[0], show: lab.services.homeCollection },
    { icon: <IconWhatsApp className="size-6" />, text: t.trust[1], show: true },
    { icon: <IconLang className="size-6" />, text: t.trust[2], show: true },
    { icon: <IconCalendar className="size-6" />, text: sevenDays ? t.trust[3] : t.trustSun, show: true },
  ].filter((x) => x.show);
  return (
    <div className={`${wrap} relative z-10 -mt-14`}>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-rule shadow-card lg:grid-cols-4">
        {items.map((x) => (
          <li key={x.text} className="flex items-center gap-3 bg-white px-4 py-5 sm:px-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky text-brand">{x.icon}</span>
            <span className="text-[15.5px] font-bold leading-snug">{x.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Categories({ site }: { site: Site }) {
  const { t, base } = site;
  return (
    <section className={`${wrap} py-16`}>
      <SectionHead title={t.catTitle} intro={t.catIntro} />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {activeGroups.map((g: Group) => {
          const n = tests.filter((x) => x.group === g).length;
          return (
            <li key={g}>
              <Link href={`${base}/rates/?g=${g}`} className="group flex h-full flex-col items-start gap-3 rounded-2xl border border-rule bg-white p-4 transition-colors hover:border-brand hover:bg-sky/40">
                <span className="grid size-12 place-items-center rounded-2xl bg-sky text-brand transition-colors group-hover:bg-brand group-hover:text-white"><GroupIcon group={g} className="size-6" /></span>
                <span>
                  <span className="block text-[16px] font-bold leading-snug">{t.groups[g]}</span>
                  <span className="block text-[14px] text-muted">{n === 1 ? t.count1 : fmt(t.count, { n })}</span>
                </span>
              </Link>
            </li>
          );
        })}
        <li>
          <Link href={`${base}/rates/`} className="flex h-full flex-col items-start gap-3 rounded-2xl bg-navy p-4 text-white hover:bg-brand-dark">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/15"><IconArrow className="size-6" /></span>
            <span>
              <span className="block text-[16px] font-bold leading-snug">{fmt(t.viewAllRates, { n: tests.length })}</span>
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}

export function HomePage({ site }: { site: Site }) {
  const { t, base } = site;
  const popular = tests.filter((x) => x.popular).slice(0, 8);
  return (
    <Shell site={site} page="">
      {jsonLd(site)}
      <Hero site={site} />
      <TrustStrip site={site} />
      <Categories site={site} />

      <section className="bg-page py-16">
        <div className={wrap}>
          <SectionHead
            title={t.popular}
            intro={t.popularNote}
            action={<Link href={`${base}/rates/`} className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-brand px-5 font-bold text-brand hover:bg-white">{fmt(t.viewAllRates, { n: tests.length })}<IconArrow className="size-5" /></Link>}
          />
          <div className="scroller -mx-4 mt-8 flex gap-4 px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
            {popular.map((x) => (
              <div key={x.id} className="w-[78%] max-w-[300px] shrink-0 sm:w-[44%] lg:w-auto lg:max-w-none"><TestCard site={site} x={x} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16`}>
        <SectionHead title={t.packagesTitle} intro={t.packagesIntro} />
        <div className="scroller -mx-4 mt-8 flex gap-4 px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
          {packages.map((p, i) => (
            <div key={p.id} className="w-[84%] max-w-[340px] shrink-0 sm:w-[46%] lg:w-auto lg:max-w-none"><PackageCard site={site} p={p} featured={i === 0} /></div>
          ))}
        </div>
      </section>

      {lab.services.homeCollection && (
        <section className={`${wrap} pb-16`}>
          <div className="hero-field relative overflow-hidden rounded-[32px] p-6 text-white sm:p-10 lg:p-12">
            <div aria-hidden className="dot-grid absolute inset-0 opacity-40" />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
              <div>
                <h2 className="text-[30px] font-extrabold leading-tight sm:text-[38px]">{t.collectionTitle}</h2>
                <p className="mt-3 max-w-lg text-[17px] text-white/80">{t.collectionText}</p>
                <Link href={`${base}/home-collection/`} className="mt-6 inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-6 text-[17px] font-bold text-navy hover:bg-sky">
                  {t.collectionCta}<IconArrow className="size-5" />
                </Link>
              </div>
              <ol className="grid gap-3">
                {t.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <span className="num grid size-11 shrink-0 place-items-center rounded-full bg-white text-[18px] font-extrabold text-navy">{i + 1}</span>
                    <span className="text-[16.5px] font-semibold leading-snug">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      <section className="bg-page py-16">
        <div className={wrap}>
          <SectionHead title={t.whyTitle} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.why.map(([title, text], i) => (
              <li key={title} className="rounded-3xl bg-white p-6 shadow-card">
                <span className="grid size-12 place-items-center rounded-2xl bg-sky text-brand">
                  {[<IconRupee key="r" className="size-6" />, <IconHome key="h" className="size-6" />, <IconWhatsApp key="w" className="size-6" />, <IconLang key="l" className="size-6" />][i]}
                </span>
                <h3 className="mt-4 text-[19px] font-extrabold">{title}</h3>
                <p className="mt-1.5 text-[15.5px] text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {site.demo && <LabSlots site={site} />}
      <Faq site={site} />

      <section className={`${wrap} grid gap-4 pb-8 md:grid-cols-2`}>
        <Timings site={site} />
        <Contact site={site} />
      </section>
    </Shell>
  );
}

/** Marked places for the lab's own photos and pathologist, shown only on demo sites. */
function LabSlots({ site }: { site: Site }) {
  const { t } = site;
  return (
    <section className={`${wrap} py-16`}>
      <SectionHead title={t.labTitle} />
      <div className="mt-8 grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {t.labRooms.map((r) => (
            <div key={r} className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-rule bg-page p-2 text-center sm:aspect-[4/5] sm:rounded-3xl sm:p-4">
              <div>
                <IconImage className="mx-auto size-8 text-muted" />
                <p className="mt-2 text-[14px] font-bold leading-snug sm:text-[16px]">{r}</p>
                <p className="hidden text-[14px] text-muted sm:block">{t.photoHint}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-rule bg-page p-6">
          <span className="grid size-14 place-items-center rounded-full bg-white text-muted"><IconUser className="size-7" /></span>
          <p className="mt-4 text-[19px] font-extrabold">{t.doctorTitle}</p>
          <p className="mt-1 text-[15px] text-muted">{t.pathologist} · {t.regNo}</p>
          <p className="text-[14px] text-muted">{t.slotHint}</p>
        </div>
      </div>
    </section>
  );
}

function Faq({ site }: { site: Site }) {
  const { t } = site;
  return (
    <section className={`${wrap} grid gap-8 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}>
      <SectionHead title={t.faqTitle} />
      <div className="grid gap-3">
        {t.faqs.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-rule bg-white px-5 open:shadow-card">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-[17px] font-bold">
              {q}<IconChevron className="chev size-5 shrink-0 text-brand transition-transform" />
            </summary>
            <p className="pb-5 text-[16px] text-muted">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function PageHero({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="hero-field relative overflow-hidden text-white">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className={`${wrap} relative py-10 sm:py-14`}>
        <h1 className="text-[34px] font-extrabold leading-tight sm:text-[48px]">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-[17px] text-white/80">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function RatesPage({ site }: { site: Site }) {
  const { t, lang } = site;
  return (
    <Shell site={site} page="rates">
      <div className="print-only mb-3 border-b-2 border-black px-4 pb-2">
        <p className="text-[16pt] font-bold">{site.name}</p>
        <p>{site.isDemoLink ? site.area : lab.address[lang]}{site.phoneDisplay ? ` · ${site.phoneDisplay}` : ""}</p>
        <p className="text-[12pt] font-bold">{t.ratesTitle} · {fmt(t.ratesUpdated, { d: formatDate(lab.ratesUpdated, lang) })}</p>
        {site.demo && <p className="text-[9pt]">{t.demoLabel}</p>}
      </div>
      <div className="no-print">
        <PageHero title={t.ratesTitle} intro={t.ratesIntro}>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[15px] font-semibold ring-1 ring-white/15">
            <IconCalendar className="size-4" />{fmt(t.ratesUpdated, { d: formatDate(lab.ratesUpdated, lang) })}
          </p>
        </PageHero>
      </div>
      <div className={`${wrap} pt-4`}>
        <details className="no-print text-[15px]">
          <summary className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-bold text-brand">{t.legend}<IconChevron className="chev size-4" /></summary>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 pb-2">
            {(["edta", "fluoride", "serum", "citrate", "urine", "stool", "none"] as const).map((s) => (
              <li key={s} className="inline-flex items-center gap-2">
                <span aria-hidden className="inline-block size-3.5 rounded-full ring-1 ring-black/20" style={{ background: s === "none" ? "#fff" : `var(--color-tube-${s})` }} />
                {t.tubes[s]}
              </li>
            ))}
          </ul>
        </details>
        <RateTable
          tests={tests}
          groups={activeGroups}
          lang={lang}
          t={t}
          hay={Object.fromEntries(tests.map((x) => [x.id, haystack(x, dicts)]))}
          labName={site.name}
          scope={site.root}
          wa={site.wa}
        />
        <p className="print-only mt-3 text-[9pt]">{t.printFoot}</p>
        <p className="no-print mt-6 pb-10 text-[15px] text-muted">{t.footNoAdvice}</p>
      </div>
    </Shell>
  );
}

export function PackagesPage({ site }: { site: Site }) {
  const { t } = site;
  return (
    <Shell site={site} page="packages">
      <PageHero title={t.packagesTitle} intro={t.packagesIntro} />
      <div className={`${wrap} grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4`}>
        {packages.map((p, i) => <PackageCard key={p.id} site={site} p={p} featured={i === 0} />)}
      </div>
      <Faq site={site} />
    </Shell>
  );
}

export function CollectionPage({ site }: { site: Site }) {
  const { t } = site;
  return (
    <Shell site={site} page="home-collection">
      <PageHero title={t.collectionTitle} intro={t.collectionText} />
      <div className={`${wrap} grid gap-6 py-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]`}>
        <div className="rounded-3xl border border-rule bg-white p-6 shadow-card sm:p-8">
          <CollectionForm t={t} labName={site.name} wa={site.wa} />
        </div>
        <div className="grid content-start gap-4">
          <div className="rounded-3xl bg-sky p-6">
            <h2 className="text-[22px] font-extrabold">{t.stepsTitle}</h2>
            <ol className="mt-4 grid gap-4">
              {t.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="num grid size-10 shrink-0 place-items-center rounded-full bg-brand font-extrabold text-white">{i + 1}</span>
                  <span className="pt-1.5 font-semibold leading-snug">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <Timings site={site} />
        </div>
      </div>
    </Shell>
  );
}

function Slot({ site, label, value, demoHint }: { site: Site; label: string; value: string; demoHint: string }) {
  if (value) return (<div className="border-b border-rule py-3"><dt className="text-[15px] text-muted">{label}</dt><dd className="font-bold">{value}</dd></div>);
  if (!site.demo) return null;
  return (
    <div className="my-2 rounded-2xl border-2 border-dashed border-rule px-4 py-3">
      <dt className="text-[15px] font-bold">{label}</dt>
      <dd className="text-[14.5px] text-muted">{demoHint}</dd>
    </div>
  );
}

export function AboutPage({ site }: { site: Site }) {
  const { t } = site;
  const doctor = [lab.pathologist.name, lab.pathologist.qualification].filter(Boolean).join(", ");
  return (
    <Shell site={site} page="about">
      <PageHero title={t.aboutTitle} intro={t.aboutIntro}>
        <div className="mt-6 flex flex-wrap gap-3">
          {site.phone && (
            <a href={`tel:+${site.phone}`} className="num inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-6 text-[17px] font-bold text-navy hover:bg-sky">
              <IconPhone className="size-5" />{t.call} {site.phoneDisplay}
            </a>
          )}
          <WaButton big site={site} label={t.whatsappUs} text={fmt(t.wa.hello, { lab: site.name })} />
        </div>
      </PageHero>
      <div className={`${wrap} grid gap-4 py-10 md:grid-cols-2`}>
        <Contact site={site} />
        <Timings site={site} />
      </div>
      <div className={`${wrap} pb-6`}>
        <dl className="grid gap-x-6 md:grid-cols-3">
          <Slot site={site} label={t.regNo} value={site.isDemoLink ? "" : lab.registrationNumber} demoHint={t.slotHint} />
          <Slot site={site} label={t.pathologist} value={site.isDemoLink ? "" : doctor} demoHint={t.slotHint} />
          <Slot site={site} label={t.accreditation} value={site.isDemoLink ? "" : lab.accreditation} demoHint={t.slotHint} />
        </dl>
      </div>
      {site.demo && <LabSlots site={site} />}
    </Shell>
  );
}
