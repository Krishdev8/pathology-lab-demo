import { langs } from "@/lib/i18n";
import { demoLabs } from "@/lib/data";
import { ogImage, ogSize } from "@/components/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Lab website preview";
export const generateStaticParams = () => demoLabs.flatMap((d) => langs.map((lang) => ({ slug: d.slug, lang })));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = demoLabs.find((x) => x.slug === slug)!;
  return ogImage(d.name, d.area);
}
