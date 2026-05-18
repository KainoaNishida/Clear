import type { StorySection } from "@/lib/story";

type StoryProgressProps = {
  sections: StorySection[];
};

export function StoryProgress({ sections }: StoryProgressProps) {
  return (
    <nav
      aria-label="Story progress"
      className="min-w-0"
    >
      <ol className="flex max-w-full gap-2 overflow-x-auto py-3">
        {sections.map((section, index) => (
          <li className="shrink-0" key={section.id}>
            <a
              className="flex min-h-10 items-center gap-2 rounded-full border border-transparent bg-paper-soft px-3 py-2 text-sm transition hover:border-line hover:bg-paper focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              href={`#${section.id}`}
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-oat text-[11px] font-semibold text-ink">
                {index + 1}
              </span>
              <span className="whitespace-nowrap leading-5 text-ink/70">
                {section.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
