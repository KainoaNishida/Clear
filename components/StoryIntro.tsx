import { Tag } from "@/components/Tag";
import type { Story } from "@/lib/story";

type StoryIntroProps = {
  story: Story;
};

export function StoryIntro({ story }: StoryIntroProps) {
  return (
    <header className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-8">
      <div className="flex flex-wrap gap-2">
        {story.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">
          Article companion
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          {story.title}
        </h1>
        <p className="text-sm font-medium text-moss">
          {story.status} · Reviewed {story.lastReviewedAt}
        </p>
        <p className="max-w-3xl text-lg leading-8 text-ink/70">
          {story.summary}
        </p>
      </div>
      <div className="mt-6 rounded-lg bg-oat/70 p-4">
        <p className="text-sm font-semibold text-ink">Why it matters</p>
        <p className="mt-2 text-sm leading-6 text-ink/70">{story.whyItMatters}</p>
      </div>
    </header>
  );
}
