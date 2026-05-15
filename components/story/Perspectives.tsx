"use client";

import { SectionCard } from "@/components/SectionCard";
import { getPerspectiveFraming } from "@/components/story/storyUtils";
import type { Perspective } from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type PerspectiveComparisonProps = {
  perspectives: Perspective[];
};

export function PerspectiveComparison({
  perspectives
}: PerspectiveComparisonProps) {
  return (
    <SectionCard
      id="perspectives"
      eyebrow="Perspective comparison"
      title="The disagreement is structured around competing legal duties."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {perspectives.map((perspective) => (
          <PerspectiveCard key={perspective.id} perspective={perspective} />
        ))}
      </div>
    </SectionCard>
  );
}

function PerspectiveCard({ perspective }: { perspective: Perspective }) {
  const framing = getPerspectiveFraming(perspective);

  return (
    <article className="rounded-lg border border-line bg-paper-soft p-4">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-quiet-blue">
        {framing}
      </p>
      <h3 className="mt-3 font-serif text-2xl text-ink">
        {perspective.title}
      </h3>
      <p className="mt-3 border-l-2 border-clay/50 pl-3 text-lg font-semibold leading-7 text-ink">
        {perspective.mainClaim}
      </p>
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg bg-paper p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-moss">
            Underlying value
          </p>
          <p className="mt-1 text-sm leading-6 text-ink/70">
            {perspective.underlyingValue}
          </p>
        </div>
        <div className="rounded-lg bg-paper p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">
            Tradeoff
          </p>
          <p className="mt-1 text-sm leading-6 text-ink/70">
            {perspective.tradeoff}
          </p>
        </div>
      </div>
      <details
        className="mt-3"
        onToggle={(event) => {
          if (event.currentTarget.open) {
            trackInteraction("viewed_perspective", {
              perspectiveId: perspective.id
            });
          }
        }}
      >
        <summary className="cursor-pointer list-none text-sm font-semibold text-quiet-blue">
          Supporting argument
        </summary>
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {perspective.supportingArgument}
        </p>
        {perspective.evidenceSummary ? (
          <p className="mt-2 text-sm leading-6 text-ink/70">
            <span className="font-semibold text-ink">Evidence context:</span>{" "}
            {perspective.evidenceSummary}
          </p>
        ) : null}
      </details>
      <CounterargumentPanel
        counterargument={perspective.strongestCounterargument}
      />
    </article>
  );
}

function CounterargumentPanel({
  counterargument
}: {
  counterargument: Perspective["strongestCounterargument"];
}) {
  return (
    <details
      className="mt-4 rounded-lg border border-line bg-paper p-3"
      onToggle={(event) => {
        if (event.currentTarget.open) {
          trackInteraction("opened_counterargument", {
            counterargumentId: counterargument.id
          });
        }
      }}
    >
      <summary className="cursor-pointer list-none text-sm font-semibold text-quiet-blue">
        Strongest counterargument
      </summary>
      <p className="mt-2 text-sm leading-6 text-ink/70">
        {counterargument.argumentText}
      </p>
      <p className="mt-2 text-sm leading-6 text-ink/70">
        {counterargument.whyItMatters}
      </p>
      {counterargument.whatWouldStrengthenIt ? (
        <p className="mt-2 text-sm leading-6 text-ink/70">
          <span className="font-semibold text-ink">
            What would strengthen it:
          </span>{" "}
          {counterargument.whatWouldStrengthenIt}
        </p>
      ) : null}
      {counterargument.whatWouldWeakenIt ? (
        <p className="mt-2 text-sm leading-6 text-ink/70">
          <span className="font-semibold text-ink">
            What would weaken it:
          </span>{" "}
          {counterargument.whatWouldWeakenIt}
        </p>
      ) : null}
    </details>
  );
}
