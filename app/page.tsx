import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { StoryCard } from "@/components/StoryCard";
import { featuredStory } from "@/lib/placeholder-story";

export default function Home() {
  return (
    <AppShell>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-5 py-8 sm:px-8 sm:py-12">
        <section className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-moss">
            Today in context
          </p>
          <div className="space-y-4">
            <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
              Read the story with the background already in reach.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-ink/70 sm:text-lg">
              Clear starts with the context a careful reader would want nearby:
              key actors, concepts, timelines, disagreements, and sources.
            </p>
          </div>
        </section>

        <StoryCard story={featuredStory} />

        <EmptyState
          title="More stories will appear here later."
          description="For now, the prototype focuses on one complete vertical slice so the reading experience can be tested end to end."
        />
      </main>
    </AppShell>
  );
}
