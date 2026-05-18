import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ArticleCompanionView } from "@/components/ArticleCompanionView";
import {
  getPublishedStoryBySlug,
  listPublishedStories
} from "@/lib/db/repository";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const stories = await listPublishedStories();

  return stories.map((story) => ({
    slug: story.metadata.slug
  }));
}

export async function generateMetadata({
  params
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getPublishedStoryBySlug(slug);

  if (!story) {
    return {
      title: "Story not found"
    };
  }

  return {
    title: story.metadata.title,
    description: story.readerFrame.summary,
    openGraph: {
      title: `${story.metadata.title} | Clear`,
      description: story.readerFrame.summary,
      type: "article"
    }
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = await getPublishedStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  return (
    <AppShell>
      <ArticleCompanionView
        feedbackUrl={process.env.NEXT_PUBLIC_FEEDBACK_URL}
        story={story}
      />
    </AppShell>
  );
}

