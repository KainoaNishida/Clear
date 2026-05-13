import type { StorySection } from "@/lib/placeholder-story";

type StoryProgressProps = {
  sections: StorySection[];
};

export function StoryProgress({ sections }: StoryProgressProps) {
  return (
    <nav
      aria-label="Story progress"
      className="rounded-lg border border-line bg-paper-soft p-4 shadow-soft"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
        Story path
      </p>
      <ol className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {sections.map((section, index) => (
          <li className="shrink-0 lg:shrink" key={section.id}>
            <a
              className="flex min-w-44 items-start gap-3 rounded-lg border border-transparent p-3 text-sm transition hover:border-line hover:bg-paper lg:min-w-0"
              href={`#${section.id}`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-oat text-xs font-semibold text-ink">
                {index + 1}
              </span>
              <span className="leading-5 text-ink/70">{section.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
