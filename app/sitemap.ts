import type { MetadataRoute } from "next";

import { listPublishedStories } from "@/lib/db/repository";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await listPublishedStories();

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1
    },
    ...stories.map((story) => ({
      url: `${siteUrl}/story/${story.metadata.slug}`,
      lastModified: new Date(story.metadata.lastReviewedAt),
      changeFrequency: "weekly" as const,
      priority: 0.9
    }))
  ];
}
