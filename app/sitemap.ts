import type { MetadataRoute } from "next";

import { featuredStory } from "@/lib/story";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(featuredStory.lastReviewedAt),
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${siteUrl}${featuredStory.href}`,
      lastModified: new Date(featuredStory.lastReviewedAt),
      changeFrequency: "weekly",
      priority: 0.9
    }
  ];
}
