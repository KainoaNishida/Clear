import { PrimaryButton } from "@/components/PrimaryButton";
import { Tag } from "@/components/Tag";
import type { Story } from "@/src/data/louisianaCallais";

type StoryCardProps = {
  story: Story;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <section className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-7">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-2">
          {story.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">
                Featured story
              </p>
              <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
                {story.title}
              </h2>
            </div>
            <div className="space-y-3 sm:w-80">
              <div className="rounded-lg border border-line bg-paper px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
                  {story.card.contextLevel.label}
                </p>
                <p className="mt-1 font-serif text-2xl leading-none text-ink">
                  {story.card.contextLevel.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-ink/60">
                  {story.card.contextLevel.description}
                </p>
              </div>
              <div className="sm:[&>a]:w-full">
                <PrimaryButton href={story.href}>{story.card.ctaLabel}</PrimaryButton>
              </div>
            </div>
          </div>

          <p className="max-w-2xl text-base leading-7 text-ink/70">
            {story.summary}
          </p>
        </div>

        <div className="grid gap-4 border-y border-line py-4 sm:grid-cols-[1fr_220px]">
          <div>
            <p className="text-sm font-semibold text-ink">Why this is hard</p>
            <p className="mt-2 text-sm leading-6 text-ink/70">
              {story.card.whyThisIsHard}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Required concepts</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {story.card.requiredConcepts.map((concept) => (
                <span
                  className="rounded-full border border-line bg-oat/70 px-3 py-1 text-xs font-medium text-ink/75"
                  key={concept}
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
