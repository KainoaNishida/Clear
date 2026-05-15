import Image from "next/image";

import { getReaderPromise } from "@/components/story/storyUtils";
import type { Story } from "@/src/content-model";

type StoryOverviewProps = {
  story: Story;
  onContinue: () => void;
  onSkipToArticle: () => void;
};

export function StoryOverview({
  story,
  onContinue,
  onSkipToArticle
}: StoryOverviewProps) {
  const previewConcepts = story.requiredConcepts.slice(0, 4);

  return (
    <section className="overflow-hidden rounded-lg border border-line bg-paper-soft shadow-soft">
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_430px]">
        <div className="p-5 sm:p-8 lg:p-10">
          <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-line pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">
            <span>Clear Sunday Feature</span>
            <span aria-hidden="true">/</span>
            <span>{story.publishedAt}</span>
            <span aria-hidden="true">/</span>
            <span>{story.contextLevel} context</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {story.topicTags.map((tag) => (
              <span
                className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink/70"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-clay">
            Today in context
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-none text-ink sm:text-6xl">
            {story.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/75 sm:text-xl">
            {story.dek}
          </p>

          <div className="mt-7 border-l-2 border-clay/50 pl-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
              The tension
            </p>
            <p className="mt-2 max-w-3xl text-base leading-7 text-ink/78 sm:text-lg sm:leading-8">
              {story.summary} {story.whyItMatters}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              className="min-h-11 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={onContinue}
              type="button"
            >
              Start with context
            </button>
            <button
              className="min-h-11 rounded-lg border border-line bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={onSkipToArticle}
              type="button"
            >
              Read now
            </button>
          </div>
        </div>

        <aside className="border-t border-line bg-paper lg:border-l lg:border-t-0">
          <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-oat/40">
            <Image
              alt="Editorial illustration of redistricting lines, courthouse columns, and ballot marks"
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 430px, 100vw"
              src="/callais-sunday-feature.png"
            />
          </div>
          <div className="p-5 sm:p-6 lg:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
              Reader promise
            </p>
            <p className="mt-3 font-serif text-2xl leading-tight text-ink">
              {getReaderPromise(story)}
            </p>
            <div className="mt-6 rounded-lg border border-line bg-paper-soft p-4">
              <p className="text-sm font-semibold text-ink">Central question</p>
              <p className="mt-2 text-sm leading-6 text-ink/70">
                {story.centralQuestion}
              </p>
            </div>
            <div className="mt-5">
              <p className="text-sm font-semibold text-ink">Context nearby</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {previewConcepts.map((concept) => (
                  <span
                    className="rounded-full border border-line bg-paper-soft px-3 py-1 text-xs font-medium text-ink/70"
                    key={concept.conceptId}
                  >
                    {concept.name}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-ink/60">
              {story.estimatedReadTimeMinutes} minute read, with definitions,
              actors, and source trails nearby.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
