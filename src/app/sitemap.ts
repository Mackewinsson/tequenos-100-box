import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/catalog.config";
import { SEO_PAGES } from "@/data/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: SITE_CONFIG.siteUrl,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
  };

  const tequenosEntry: MetadataRoute.Sitemap[number] = {
    url: `${SITE_CONFIG.siteUrl}/tequenos`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.98,
  };

  const quesosEntry: MetadataRoute.Sitemap[number] = {
    url: `${SITE_CONFIG.siteUrl}/quesos`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  };

  const panDeJamonEntry: MetadataRoute.Sitemap[number] = {
    url: `${SITE_CONFIG.siteUrl}/pan-de-jamon`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  };

  const seoEntries: MetadataRoute.Sitemap = SEO_PAGES.map((page) => ({
    url: `${SITE_CONFIG.siteUrl}${page.path}`,
    lastModified: new Date(page.updatedAt),
    changeFrequency: "weekly",
    priority: page.category === "zonas" ? 0.8 : 0.9,
  }));

  return [homeEntry, tequenosEntry, quesosEntry, panDeJamonEntry, ...seoEntries];
}
