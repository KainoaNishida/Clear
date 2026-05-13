import { PrimaryButton } from "@/components/PrimaryButton";
import { Tag } from "@/components/Tag";
import type { Story } from "@/lib/placeholder-story";

type StoryCardProps = {
  story: Story;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <section className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-7">
      <div className="flex flex-wrap gap-2">
        {story.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">
          Featured story
        </p>
        <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
          {story.title}
        </h2>
        <p className="text-base leading-7 text-ink/70">{story.summary}</p>
      </div>
      <div className="mt-6">
        <PrimaryButton href={story.href}>Start with context</PrimaryButton>
      </div>
    </section>
  );
}
