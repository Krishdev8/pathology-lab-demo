import { langs } from "@/lib/i18n";
import { demoLabsForBuild } from "@/lib/data";
import { ogImage } from "@/components/og";

export const dynamic = "force-static";
export const generateStaticParams = () => demoLabsForBuild.flatMap((d) => langs.map((lang) => ({ slug: d.slug, lang })));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = demoLabsForBuild.find((x) => x.slug === slug)!;
  return ogImage(d.name, d.area);
}
