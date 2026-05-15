import { AppShell } from "@/components/AppShell";
import { ArticleScreen } from "@/components/ArticleScreen";
import { getPublishedStoryBySlug } from "@/src/server/stories/repository";
import { notFound } from "next/navigation";

export default async function LouisianaVCallaisPage() {
  const bundle = await getPublishedStoryBySlug("louisiana-v-callais");

  if (!bundle) {
    notFound();
  }

  return (
    <AppShell>
      <ArticleScreen
        concepts={bundle.concepts}
        story={bundle.story}
      />
    </AppShell>
  );
}
