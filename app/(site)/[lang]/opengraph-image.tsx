import { lab } from "@/lab.config";
import { langs } from "@/lib/i18n";
import { ogImage, ogSize } from "@/components/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = lab.name.en;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export default function Image() {
  return ogImage(lab.name.en, lab.area.en);
}
