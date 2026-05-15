import type { Concept, Story } from "@/src/content-model";
import {
  louisianaCallaisConcepts,
  louisianaCallaisStory
} from "@/src/content-seed";

export type PublishedStoryBundle = {
  story: Story;
  concepts: Concept[];
};

const publishedSeedStories: Record<string, PublishedStoryBundle> = {
  "louisiana-v-callais": {
    story: louisianaCallaisStory,
    concepts: louisianaCallaisConcepts
  }
};

export async function getPublishedStoryBySlug(
  slug: string
): Promise<PublishedStoryBundle | null> {
  return publishedSeedStories[slug] ?? null;
}

export async function listPublishedStories() {
  return Object.entries(publishedSeedStories).map(([slug, bundle]) => ({
    slug,
    story: bundle.story
  }));
}
