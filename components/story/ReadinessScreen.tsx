import { SectionCard } from "@/components/SectionCard";
import { getRequiredConcepts } from "@/components/story/storyUtils";
import type { ContextCheckResult } from "@/components/story/types";
import type { Concept, Story } from "@/src/content-model";

type ReadinessScreenProps = {
  story: Story;
  concepts: Concept[];
  reviewedConceptIds: string[];
  contextCheckResult: ContextCheckResult | null;
  onRead: () => void;
  onReviewContext: () => void;
};

export function ReadinessScreen({
  story,
  concepts,
  reviewedConceptIds,
  contextCheckResult,
  onRead,
  onReviewContext
}: ReadinessScreenProps) {
  const requiredConcepts = getRequiredConcepts(story, concepts);
  const reviewedConcepts = requiredConcepts.filter(({ concept }) =>
    reviewedConceptIds.includes(concept.id)
  );
  const worthReviewing = requiredConcepts.filter(({ concept }) =>
    contextCheckResult?.recommendedConceptIds.includes(concept.id)
  );

  return (
    <SectionCard
      id="readiness"
      eyebrow="Ready to read"
      title="You have enough context to enter the article."
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <p className="text-base leading-7 text-ink/75">
            Definitions, sources, actors, and claims will stay connected to the
            section you are reading. You can keep going even if a few concepts
            still feel fuzzy.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-paper p-4">
              <p className="text-sm font-semibold text-ink">
                Marked familiar
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(reviewedConcepts.length > 0
                  ? reviewedConcepts
                  : requiredConcepts.slice(0, 2)
                ).map(({ concept }) => (
                  <span
                    className="rounded-full bg-oat/70 px-3 py-1 text-xs font-medium text-ink/75"
                    key={concept.id}
                  >
                    {concept.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-line bg-paper p-4">
              <p className="text-sm font-semibold text-ink">Worth reviewing</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(worthReviewing.length > 0
                  ? worthReviewing
                  : requiredConcepts.slice(0, 3)
                ).map(({ concept }) => (
                  <span
                    className="rounded-full border border-line bg-paper-soft px-3 py-1 text-xs font-medium text-ink/70"
                    key={concept.id}
                  >
                    {concept.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="rounded-lg border border-line bg-paper p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
            Up next
          </p>
          <p className="mt-2 font-serif text-2xl leading-tight text-ink">
            {story.shortTitle}
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/65">
            {story.estimatedReadTimeMinutes} minute read with context attached
            to the story sections.
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <button
              className="min-h-11 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={onRead}
              type="button"
            >
              Read the story
            </button>
            <button
              className="min-h-11 rounded-lg border border-line bg-paper-soft px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={onReviewContext}
              type="button"
            >
              Review context
            </button>
          </div>
        </aside>
      </div>
    </SectionCard>
  );
}
