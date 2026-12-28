import type { MetadataRoute } from "next";
import { lab } from "@/lab.config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (lab.mode === "demo") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/demo/" }, sitemap: `${lab.siteUrl}/sitemap.xml` };
}
