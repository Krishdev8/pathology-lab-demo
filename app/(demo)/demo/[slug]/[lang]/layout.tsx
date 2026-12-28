import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Html } from "@/components/Html";
import { langs, isLang } from "@/lib/i18n";
import { demoLabsForBuild } from "@/lib/data";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export const generateStaticParams = () => demoLabsForBuild.flatMap((d) => langs.map((lang) => ({ slug: d.slug, lang })));
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#13355e" };

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ slug: string; lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Html lang={lang}>{children}</Html>;
}
