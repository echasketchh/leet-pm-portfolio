import type { MetadataRoute } from "next";
import { CASES } from "@/lib/content";
import { SITE_URL, caseUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...CASES.map((c) => ({ url: `${SITE_URL}${caseUrl(c.slug)}` }))];
}
