import { CollectionPage } from "@/components/pages";
import { getSite } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import type { Lang } from "@/lab.config";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  return pageMeta(getSite((await params).lang), "home-collection");
}
export default async function Page({ params }: P) {
  return <CollectionPage site={getSite((await params).lang)} />;
}
