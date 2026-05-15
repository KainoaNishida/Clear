import type { StoryStage } from "@/components/story/types";

type StoryStageNavProps = {
  stage: StoryStage;
};

export function StoryStageNav({ stage }: StoryStageNavProps) {
  const stages: Array<{ ids: StoryStage[]; label: string }> = [
    { ids: ["overview"], label: "Start" },
    { ids: ["context", "context_check"], label: "Context" },
    { ids: ["readiness"], label: "Ready" },
    { ids: ["article"], label: "Read" },
    { ids: ["synthesis"], label: "Reflect" }
  ];
  const activeIndex = stages.findIndex((item) => item.ids.includes(stage));

  return (
    <nav
      aria-label="Story path"
      className="mb-6 rounded-full border border-line/80 bg-paper-soft/80 px-2 py-2 sm:mb-8 sm:px-3"
    >
      <ol className="flex min-w-max items-center gap-1 overflow-x-auto">
        {stages.map((item, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;

          return (
            <li
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? "bg-ink text-paper-soft"
                  : isPast
                    ? "text-moss"
                    : "text-ink/45"
              }`}
              key={item.label}
            >
              {item.label}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
