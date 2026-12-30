import { ForYouPage } from "@/components/ForYou";
import { getSite } from "@/lib/site";
import { pitchMeta } from "@/lib/pitchMeta";
import type { Lang } from "@/lab.config";

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  return pitchMeta(getSite((await params).lang));
}
export default async function Page({ params }: P) {
  return <ForYouPage site={getSite((await params).lang)} />;
}
