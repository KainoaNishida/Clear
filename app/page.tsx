import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { StoryCard } from "@/components/StoryCard";
import { listPublishedStories } from "@/lib/db/repository";

export default async function Home() {
  const stories = await listPublishedStories();

  return (
    <AppShell>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-5 py-8 sm:px-8 sm:py-12">
        <section className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-moss">
            User-testing prototype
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

        <section
          aria-labelledby="how-clear-works"
          className="rounded-lg border border-line bg-paper-soft p-5 sm:p-7"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">
            How Clear works
          </p>
          <h2
            className="mt-3 font-serif text-3xl leading-tight text-ink"
            id="how-clear-works"
          >
            Context first, then the article with help nearby.
          </h2>
          <div className="mt-5 grid gap-4 text-sm leading-6 text-ink/70 sm:grid-cols-3">
            <p>
              Clear starts with the background a reader needs before the
              argument gets loud.
            </p>
            <p>
              Companion notes explain terms, actors, timelines, and structured
              disagreement without turning the story into a lesson.
            </p>
            <p>
              Source ledgers show where the record comes from. Clear does not
              score sources or label ideology.
            </p>
          </div>
        </section>

        {stories.map((story) => (
          <StoryCard key={story.metadata.slug} story={story} />
        ))}

        <EmptyState
          title="More stories will appear here later."
          description="The v2 ingestion foundation now prepares civic/legal story drafts for human review before publishing them here."
        />
      </main>
    </AppShell>
  );
}
