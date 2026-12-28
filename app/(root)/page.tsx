import Link from "next/link";
import type { Metadata } from "next";
import { lab } from "@/lab.config";
import { langNames, langs } from "@/lib/i18n";

export const metadata: Metadata = {
  title: lab.name.en,
  robots: lab.mode === "demo" ? { index: false, follow: false } : undefined,
  alternates: { languages: Object.fromEntries(langs.map((l) => [l, `/${l}/`])) },
};

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Sends visitors to the language they chose last time, or English. */
export default function Root() {
  const js = `try{var l=localStorage.getItem("lang");if(!/^(en|hi|mr)$/.test(l))l="en";location.replace(${JSON.stringify(base)}+"/"+l+"/")}catch(e){location.replace(${JSON.stringify(base)}+"/en/")}`;
  return (
    <main className="grid min-h-screen place-items-center p-6">
      <script dangerouslySetInnerHTML={{ __html: js }} />
      <nav className="flex gap-3">
        {langs.map((l) => (
          <Link key={l} href={`/${l}/`} lang={l} className="rounded-lg border-2 border-brand px-5 py-3 text-lg font-semibold text-brand-dark">{langNames[l]}</Link>
        ))}
      </nav>
    </main>
  );
}
