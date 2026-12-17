import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/structured-data";
import { getLiveArticles } from "@/content/faux-dilemme";

// Régénération périodique : un article programmé entre dans le sitemap tout seul
// le jour de sa mise en ligne, pas avant (30 min).
export const revalidate = 1800;

export default function sitemap(): MetadataRoute.Sitemap {
  const articles: MetadataRoute.Sitemap = getLiveArticles().map((a) => ({
    url: `${SITE_URL}/le-faux-dilemme/${a.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...articles,
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/le-faux-dilemme`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/a-propos`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/formation`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/formation/ateliers`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
