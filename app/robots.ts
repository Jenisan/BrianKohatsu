import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Before launch every page is marked noindex (see app/layout.tsx); crawlers must be able to read that
  return { rules: { userAgent: "*", allow: "/" }, sitemap: site.live ? `${site.url}/sitemap.xml` : undefined };
}
