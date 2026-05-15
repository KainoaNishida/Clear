"use client";

import { SectionCard } from "@/components/SectionCard";
import { formatMachineLabel } from "@/components/story/storyUtils";
import type { Actor, TimelineEvent } from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type ActorGridProps = {
  actors: Actor[];
};

export function ActorGrid({ actors }: ActorGridProps) {
  return (
    <SectionCard
      id="actors"
      eyebrow="Actors and institutions"
      title="Who is involved?"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {actors.map((actor) => (
          <ActorCard actor={actor} key={actor.id} />
        ))}
      </div>
    </SectionCard>
  );
}

function ActorCard({ actor }: { actor: Actor }) {
  return (
    <article className="rounded-lg border border-line bg-paper-soft p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-quiet-blue">
        {formatMachineLabel(actor.type)}
      </p>
      <h3 className="mt-2 font-semibold text-ink">{actor.name}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/70">
        {actor.shortDescription}
      </p>
      <details
        className="mt-3"
        onToggle={(event) => {
          if (event.currentTarget.open) {
            trackInteraction("opened_actor_card", { actorId: actor.id });
          }
        }}
      >
        <summary className="cursor-pointer list-none text-sm font-semibold text-quiet-blue">
          More context
        </summary>
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {actor.roleInStory}
        </p>
        {actor.positionSummary ? (
          <p className="mt-2 text-sm leading-6 text-ink/70">
            {actor.positionSummary}
          </p>
        ) : null}
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {actor.whyItMatters}
        </p>
      </details>
    </article>
  );
}

type TimelineProps = {
  events: TimelineEvent[];
};

export function Timeline({ events }: TimelineProps) {
  return (
    <SectionCard id="timeline" eyebrow="Timeline" title="How the dispute moved.">
      <ol className="space-y-4">
        {events.map((event) => (
          <TimelineEventItem event={event} key={event.id} />
        ))}
      </ol>
    </SectionCard>
  );
}

function TimelineEventItem({ event }: { event: TimelineEvent }) {
  return (
    <li className="grid gap-1 border-l border-line pl-4">
      <span className="text-sm font-semibold text-clay">
        {event.displayDate}
      </span>
      <span className="text-base font-semibold leading-7 text-ink">
        {event.title}
      </span>
      <p className="text-sm leading-6 text-ink/70">{event.description}</p>
      <details className="mt-1">
        <summary className="cursor-pointer list-none text-sm font-semibold text-quiet-blue">
          Why it matters
        </summary>
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {event.significance}
        </p>
      </details>
    </li>
  );
}
