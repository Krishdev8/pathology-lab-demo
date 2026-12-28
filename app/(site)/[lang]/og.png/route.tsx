import { lab } from "@/lab.config";
import { langs } from "@/lib/i18n";
import { ogImage } from "@/components/og";

export const dynamic = "force-static";
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export function GET() {
  return ogImage(lab.name.en, lab.area.en);
}
