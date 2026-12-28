import Link from "next/link";
import { lab } from "@/lab.config";
import { activeGroups, packages, testById, tests } from "@/lib/data";
import { dicts, fmt, formatDate, rupee } from "@/lib/i18n";
import { clock } from "@/lib/hours";
import { waLink, type Site } from "@/lib/site";
import { Shell } from "./Shell";
import { TubeRack } from "./TubeRack";
import { OpenStatus } from "./OpenStatus";
import { HomeSearch } from "./HomeSearch";
import { RateTable } from "./RateTable";
import { CollectionForm } from "./CollectionForm";
import { haystack } from "@/lib/search";
import { IconMap, IconPhone, IconWhatsApp, IconHome } from "./icons";

const wrap = "mx-auto max-w-6xl px-4";
const h2 = "text-[28px] font-bold leading-tight text-ink sm:text-[32px]";

function todayRange(site: Site) {
  const mon = lab.timings[1];
  return mon ? `${clock(mon.open, site.lang)} – ${clock(mon.close, site.lang)}` : "";
}

function Timings({ site }: { site: Site }) {
  const { t, lang } = site;
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <div>
      <h2 className="text-2xl font-bold">{t.timings}</h2>
      <table className="mt-3 w-full text-[16px]">
        <tbody>
          {order.map((d) => {
            const h = lab.timings[d];
            return (
              <tr key={d} className="border-b border-rule">
                <th scope="row" className="py-2.5 text-left font-semibold">{t.days[d]}</th>
                <td className="num py-2.5 text-right">{h ? `${clock(h.open, lang)} – ${clock(h.close, lang)}` : <span className="font-semibold text-alert">{t.closed}</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {lab.holidays.length > 0 && (
        <p className="mt-3 text-[15px] text-muted">
          {t.holidays}: {lab.holidays.map((d) => formatDate(d, lang)).join(", ")}
        </p>
      )}
    </div>
  );
}

function Contact({ site }: { site: Site }) {
  const { t, lang } = site;
  return (
    <div>
      <h2 className="text-2xl font-bold">{t.address}</h2>
      <p className="mt-3 text-[17px]">{site.isDemoLink ? site.area : lab.address[lang]}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={site.isDemoLink ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.area)}` : lab.mapLink} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-brand px-4 font-semibold text-brand-dark hover:bg-wash">
          <IconMap className="size-5" />{t.openMaps}
        </a>
        {site.phone && (
          <a href={`tel:+${site.phone}`} className="num inline-flex min-h-12 items-center gap-2 rounded-lg border-2 border-rule px-4 font-semibold hover:bg-wash">
            <IconPhone className="size-5 text-brand" />{site.phoneDisplay}
          </a>
        )}
      </div>
    </div>
  );
}

function WaButton({ site, text, label, big }: { site: Site; text: string; label: string; big?: boolean }) {
  return (
    <a href={waLink(site.wa, text)} className={`inline-flex items-center justify-center gap-2 rounded-xl bg-action font-semibold text-white hover:brightness-95 ${big ? "min-h-14 px-5 text-lg" : "min-h-12 px-4"}`}>
      <IconWhatsApp className={big ? "size-6" : "size-5"} />{label}
    </a>
  );
}

function PackageCard({ site, p }: { site: Site; p: (typeof packages)[number] }) {
  const { t, lang } = site;
  const list = p.tests.map((id) => testById.get(id)!).filter(Boolean);
  const sum = list.reduce((a, x) => a + x.price, 0);
  return (
    <article className="flex flex-col rounded-2xl border border-rule bg-white p-5">
      <h3 className="text-xl font-bold leading-snug">{p.name[lang]}</h3>
      <p className="num mt-1 text-[32px] font-extrabold leading-none text-brand-dark">{rupee(p.price)}</p>
      {sum > p.price && <p className="num mt-1 text-[15px] text-muted">{fmt(t.separately, { p: sum.toLocaleString("en-IN") })}</p>}
      <p className="mt-3 text-[15px]"><span className="font-semibold">{t.suits}:</span> {p.suits[lang]}</p>
      <p className="mt-3 text-[15px] font-semibold text-muted">{fmt(t.includes, { n: list.length })}</p>
      <ul className="mt-1 flex flex-wrap gap-1.5">
        {list.map((x) => (
          <li key={x.id} className="rounded-md bg-wash px-2 py-0.5 text-[14.5px] font-semibold text-brand-dark">{x.short}</li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        <WaButton site={site} label={t.askPackage} text={fmt(t.wa.pkg, { lab: site.name, p: p.name[lang], price: p.price.toLocaleString("en-IN") })} />
      </div>
    </article>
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

export function HomePage({ site }: { site: Site }) {
  const { t, lang, base } = site;
  const popular = tests.filter((x) => x.popular).slice(0, 10);
  return (
    <Shell site={site} page="">
      {jsonLd(site)}
      <section className="bg-white">
        <div className={`${wrap} grid items-center gap-6 py-6 md:py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-10 lg:py-12`}>
          <div>
            <p className="text-[16px]"><OpenStatus t={t} lang={lang} fallback={todayRange(site)} /></p>
            <h1 className="mt-3 text-[34px] font-extrabold leading-[1.08] text-ink sm:text-[46px] lg:text-[52px]">{fmt(t.heroTitle, { area: site.area })}</h1>
            <p className="mt-3 max-w-[34rem] text-[18px] text-muted">{lab.tagline[lang]}</p>
            <div className="mt-5">
              <HomeSearch action={`${base}/rates/`} label={t.searchLabel} placeholder={t.searchPlaceholder} button={t.search} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:flex">
              <Link href={`${base}/rates/`} className="inline-flex min-h-14 items-center justify-center rounded-xl border-2 border-brand px-5 text-lg font-semibold text-brand-dark hover:bg-wash">{t.seeRates}</Link>
              <WaButton big site={site} label={t.whatsappUs} text={fmt(t.wa.hello, { lab: site.name })} />
            </div>
          </div>
          <div className="rounded-3xl bg-wash px-4 pb-3 pt-6 sm:px-8 md:mx-auto md:w-full md:max-w-xl lg:max-w-none">
            <TubeRack className="mx-auto w-full max-w-[420px]" labels={["CBC", t.groups.sugar, t.groups.thyroid, "PT INR", t.samples.urine]} />
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-white">
        <div className={`${wrap} py-10`}>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className={h2}>{t.popular}</h2>
            <p className="text-[15px] text-muted">{t.popularNote}</p>
          </div>
          <ul className="mt-5 grid gap-x-12 md:grid-cols-2">
            {popular.map((x) => (
              <li key={x.id}>
                <Link href={`${base}/rates/?q=${encodeURIComponent(x.short)}`} className="flex min-h-14 items-end border-b border-rule py-2.5 hover:bg-wash/60">
                  <span className="leading-snug">
                    <span className="block font-semibold">{x.name[lang]}</span>
                    <span className="block text-[14.5px] text-muted">{x.short} · {t.report[x.report]}</span>
                  </span>
                  <span className="leader" aria-hidden />
                  <span className="num text-xl font-bold text-brand-dark">{rupee(x.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`${base}/rates/`} className="mt-5 inline-flex min-h-12 items-center rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark">
            {fmt(t.viewAllRates, { n: tests.length })}
          </Link>
        </div>
      </section>

      <section className="bg-wash">
        <div className={`${wrap} py-10`}>
          <h2 className={h2}>{t.packagesTitle}</h2>
          <p className="mt-2 max-w-2xl text-muted">{t.packagesIntro}</p>
          <div className="scroller -mx-4 mt-5 flex gap-4 px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:px-0">
            {packages.map((p) => (
              <div key={p.id} className="w-[82%] max-w-[320px] shrink-0 sm:w-[46%] lg:w-auto lg:max-w-none">
                <PackageCard site={site} p={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {lab.services.homeCollection && (
        <section className="bg-brand-dark text-white">
          <div className={`${wrap} grid items-center gap-5 py-10 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8`}>
            <span aria-hidden className="hidden size-20 place-items-center rounded-2xl bg-white/10 md:grid"><IconHome className="size-10" /></span>
            <div>
              <h2 className="text-[28px] font-bold leading-tight">{t.collectionTitle}</h2>
              <p className="mt-2 max-w-xl text-[17px] text-white/85">{t.collectionText}</p>
            </div>
            <Link href={`${base}/home-collection/`} className="inline-flex min-h-14 items-center justify-center rounded-xl bg-white px-6 text-lg font-semibold text-brand-dark hover:bg-wash">{t.collectionCta}</Link>
          </div>
        </section>
      )}

      <section className="bg-white">
        <div className={`${wrap} py-10`}>
          <h2 className={h2}>{t.stepsTitle}</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={s} className="flex gap-4 border-t-2 border-brand pt-4">
                <span className="num text-[36px] font-extrabold leading-none text-brand">{i + 1}</span>
                <span className="text-[17px] font-semibold leading-snug">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-rule bg-white">
        <div className={`${wrap} grid gap-10 py-10 md:grid-cols-2`}>
          <Timings site={site} />
          <Contact site={site} />
        </div>
      </section>
    </Shell>
  );
}

export function RatesPage({ site }: { site: Site }) {
  const { t, lang } = site;
  return (
    <Shell site={site} page="rates">
      <div className={`${wrap} pt-6`}>
        <div className="print-only mb-3 border-b-2 border-black pb-2">
          <p className="text-[16pt] font-bold">{site.name}</p>
          <p>{site.isDemoLink ? site.area : lab.address[lang]}{site.phoneDisplay ? ` · ${site.phoneDisplay}` : ""}</p>
          <p className="text-[12pt] font-bold">{t.ratesTitle} · {fmt(t.ratesUpdated, { d: formatDate(lab.ratesUpdated, lang) })}</p>
          {site.demo && <p className="text-[9pt]">{t.demoLabel}</p>}
        </div>
        <div className="no-print">
          <h1 className="text-[34px] font-extrabold leading-tight sm:text-[44px]">{t.ratesTitle}</h1>
          <p className="mt-1 font-semibold text-brand-dark">{fmt(t.ratesUpdated, { d: formatDate(lab.ratesUpdated, lang) })}</p>
          <p className="mt-2 max-w-2xl text-muted">{t.ratesIntro}</p>
          <details className="mt-3 text-[15px]">
            <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-brand">{t.legend}</summary>
            <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-2 pb-2">
              {(["edta", "fluoride", "serum", "citrate", "urine", "stool", "none"] as const).map((s) => (
                <li key={s} className="inline-flex items-center gap-2">
                  <span aria-hidden className="inline-block size-3.5 rounded-full ring-1 ring-black/25" style={{ background: s === "none" ? "#fff" : `var(--color-tube-${s})` }} />
                  {t.tubes[s]}
                </li>
              ))}
            </ul>
          </details>
        </div>
        <RateTable tests={tests} groups={activeGroups} lang={lang} t={t} hay={Object.fromEntries(tests.map((x) => [x.id, haystack(x, dicts)]))} labName={site.name} wa={site.wa} />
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
      <div className={`${wrap} py-8`}>
        <h1 className="text-[34px] font-extrabold leading-tight sm:text-[44px]">{t.packagesTitle}</h1>
        <p className="mt-2 max-w-2xl text-muted">{t.packagesIntro}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => <PackageCard key={p.id} site={site} p={p} />)}
        </div>
      </div>
    </Shell>
  );
}

export function CollectionPage({ site }: { site: Site }) {
  const { t } = site;
  return (
    <Shell site={site} page="home-collection">
      <div className={`${wrap} grid gap-8 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)]`}>
        <div>
          <h1 className="text-[34px] font-extrabold leading-tight sm:text-[44px]">{t.collectionTitle}</h1>
          <p className="mt-2 max-w-xl text-[17px] text-muted">{t.collectionText}</p>
          <div className="mt-6 max-w-xl">
            <CollectionForm t={t} labName={site.name} wa={site.wa} />
          </div>
        </div>
        <div className="md:pt-16">
          <div className="rounded-2xl bg-wash p-6">
            <h2 className="text-2xl font-bold">{t.stepsTitle}</h2>
            <ol className="mt-4 grid gap-4">
              {t.steps.map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="num grid size-9 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                  <span className="pt-1 font-semibold leading-snug">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Slot({ site, label, value, demoHint }: { site: Site; label: string; value: string; demoHint: string }) {
  if (value) return (<div className="border-b border-rule py-3"><dt className="text-[15px] text-muted">{label}</dt><dd className="font-semibold">{value}</dd></div>);
  if (!site.demo) return null;
  return (
    <div className="my-2 rounded-xl border-2 border-dashed border-rule px-4 py-3">
      <dt className="text-[15px] font-semibold">{label}</dt>
      <dd className="text-[15px] text-muted">{demoHint}</dd>
    </div>
  );
}

export function AboutPage({ site }: { site: Site }) {
  const { t } = site;
  const doctor = [lab.pathologist.name, lab.pathologist.qualification].filter(Boolean).join(", ");
  const showPhoto = site.demo;
  return (
    <Shell site={site} page="about">
      <div className={`${wrap} py-8`}>
        <h1 className="text-[34px] font-extrabold leading-tight sm:text-[44px]">{t.aboutTitle}</h1>
        <p className="mt-2 max-w-2xl text-[17px] text-muted">{t.aboutIntro}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {site.phone && (
            <a href={`tel:+${site.phone}`} className="num inline-flex min-h-14 items-center gap-2 rounded-xl border-2 border-brand px-5 text-lg font-semibold text-brand-dark hover:bg-wash">
              <IconPhone className="size-6" />{t.call} {site.phoneDisplay}
            </a>
          )}
          <WaButton big site={site} label={t.whatsappUs} text={fmt(t.wa.hello, { lab: site.name })} />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Contact site={site} />
          <Timings site={site} />
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <dl>
            <Slot site={site} label={t.regNo} value={site.isDemoLink ? "" : lab.registrationNumber} demoHint={t.slotHint} />
            <Slot site={site} label={t.pathologist} value={site.isDemoLink ? "" : doctor} demoHint={t.slotHint} />
            <Slot site={site} label={t.accreditation} value={site.isDemoLink ? "" : lab.accreditation} demoHint={t.slotHint} />
          </dl>
          {showPhoto && (
            <div className="grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-rule bg-wash p-6 text-center">
              <div>
                <p className="text-lg font-semibold">{t.labPhoto}</p>
                <p className="text-[15px] text-muted">{t.photoHint}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
