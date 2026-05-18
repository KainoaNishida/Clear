import { PrimaryButton } from "@/components/PrimaryButton";
import { Tag } from "@/components/Tag";
import type { ArticleCompanionDocument } from "@/lib/article-document";

type StoryCardProps = {
  story: ArticleCompanionDocument;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <section className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-7">
      <div className="flex flex-wrap gap-2">
        {story.metadata.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-clay">
          Featured story
        </p>
        <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
          {story.metadata.title}
        </h2>
        <p className="text-sm font-medium text-moss">
          {story.metadata.status} · Reviewed {story.metadata.lastReviewedAt}
        </p>
        <p className="text-base leading-7 text-ink/70">
          {story.readerFrame.summary}
        </p>
        <div className="grid gap-3 border-y border-line py-4 sm:grid-cols-3">
          {story.readerFrame.contextBrief.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                {item.label}
              </p>
              <p className="mt-1 text-sm leading-5 text-ink/70">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6">
        <PrimaryButton href={`/story/${story.metadata.slug}`}>
          Read the companion
        </PrimaryButton>
      </div>
    </section>
  );
}
