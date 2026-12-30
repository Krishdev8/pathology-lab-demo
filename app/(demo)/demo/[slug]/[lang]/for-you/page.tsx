import { ForYouPage } from "@/components/ForYou";
import { getSite } from "@/lib/site";
import { pitchMeta } from "@/lib/pitchMeta";
import type { Lang } from "@/lab.config";

type P = { params: Promise<{ slug: string; lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { slug, lang } = await params;
  return pitchMeta(getSite(lang, slug));
}
export default async function Page({ params }: P) {
  const { slug, lang } = await params;
  return <ForYouPage site={getSite(lang, slug)} />;
}
