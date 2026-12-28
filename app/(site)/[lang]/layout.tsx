import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Html } from "@/components/Html";
import { langs, isLang } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#13355e" };

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Html lang={lang}>{children}</Html>;
}
