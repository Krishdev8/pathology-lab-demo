import { CollectionPage } from "@/components/pages";
import { getSite } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import type { Lang } from "@/lab.config";

type P = { params: Promise<{ slug: string; lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { slug, lang } = await params;
  return pageMeta(getSite(lang, slug), "home-collection");
}
export default async function Page({ params }: P) {
  const { slug, lang } = await params;
  return <CollectionPage site={getSite(lang, slug)} />;
}
