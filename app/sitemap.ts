import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/press", "/clients"].map((p) => ({ url: `${site.url}${p}` }));
}
