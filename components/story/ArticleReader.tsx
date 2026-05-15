"use client";

import { useEffect, useMemo, useState } from "react";

import { SectionCard } from "@/components/SectionCard";
import {
  formatMachineLabel,
  resolveById
} from "@/components/story/storyUtils";
import type {
  Actor,
  AnnotatedTextSegment,
  Concept,
  GlossaryTerm,
  Source,
  Story,
  StorySection
} from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type ArticleReaderProps = {
  story: Story;
  concepts: Concept[];
  selectedTermId: string | null;
  onOpenGlossaryTerm: (termId: string | null) => void;
};

export function ArticleReader({
  story,
  concepts,
  selectedTermId,
  onOpenGlossaryTerm
}: ArticleReaderProps) {
  const sections = useMemo(
    () => [...story.sections].sort((a, b) => a.order - b.order),
    [story.sections]
  );
  const [activeSectionId, setActiveSectionId] = useState(
    sections[0]?.id ?? ""
  );
  const activeSection =
    sections.find((section) => section.id === activeSectionId) ?? sections[0];
  const selectedTerm = story.glossaryTerms.find(
    (term) => term.id === selectedTermId
  );
  const selectedTermConcept = selectedTerm?.relatedConceptId
    ? concepts.find((concept) => concept.id === selectedTerm.relatedConceptId)
    : undefined;

  useActiveSectionObserver(
    sections.map((section) => section.id),
    setActiveSectionId
  );

  return (
    <SectionCard
      id="article"
      eyebrow="Article reader"
      title={story.centralQuestion}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,680px)_minmax(280px,1fr)] lg:items-start">
        <article className="min-w-0 space-y-6">
          <header className="rounded-lg border border-line bg-paper p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
              {story.shortTitle}
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
              {story.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-ink/70">{story.dek}</p>
          </header>

          {sections.map((section) => (
            <section
              className="scroll-mt-24 rounded-lg border border-line bg-paper p-5"
              id={section.id}
              key={section.id}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
                {formatMachineLabel(section.sectionType)}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-tight text-ink">
                {section.heading}
              </h3>
              {section.keyTakeaway ? (
                <p className="mt-3 rounded-lg bg-oat/60 p-3 text-sm font-medium leading-6 text-ink/75">
                  {section.keyTakeaway}
                </p>
              ) : null}
              <div className="mt-4 text-lg leading-8 text-ink/82">
                <AnnotatedText
                  glossaryTerms={story.glossaryTerms}
                  segments={section.body}
                  onOpenGlossaryTerm={onOpenGlossaryTerm}
                />
              </div>
              <SectionSourceTrail
                sources={resolveById(story.sources, section.relatedSourceIds)}
              />
              <MobileSectionCompanion
                actors={story.actors}
                concepts={concepts}
                section={section}
                sources={story.sources}
              />
            </section>
          ))}
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-6 space-y-4">
            {selectedTerm ? (
              <InlineDefinition
                concept={selectedTermConcept}
                term={selectedTerm}
                onClose={() => onOpenGlossaryTerm(null)}
              />
            ) : null}
            {activeSection ? (
              <ReadingCompanion
                actors={story.actors}
                concepts={concepts}
                section={activeSection}
                sources={story.sources}
              />
            ) : null}
          </div>
        </aside>
      </div>
    </SectionCard>
  );
}

function SectionSourceTrail({ sources }: { sources: Source[] }) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {sources.map((source) => (
        <span
          className="rounded-full border border-line bg-paper-soft px-3 py-1 text-xs font-medium text-ink/65"
          key={source.id}
        >
          {source.publisher}
        </span>
      ))}
    </div>
  );
}

function MobileSectionCompanion({
  section,
  concepts,
  actors,
  sources
}: {
  section: StorySection;
  concepts: Concept[];
  actors: Actor[];
  sources: Source[];
}) {
  const sectionConcepts = resolveById(concepts, section.relatedConceptIds);
  const sectionActors = resolveById(actors, section.relatedActorIds);
  const sectionSources = resolveById(sources, section.relatedSourceIds);

  if (
    sectionConcepts.length === 0 &&
    sectionActors.length === 0 &&
    sectionSources.length === 0
  ) {
    return null;
  }

  return (
    <details className="mt-5 rounded-lg border border-line bg-paper-soft p-3 lg:hidden">
      <summary className="cursor-pointer list-none text-sm font-semibold text-quiet-blue">
        Section context
      </summary>
      <div className="mt-3 space-y-3">
        {sectionConcepts.length > 0 ? (
          <CompanionList
            items={sectionConcepts.map((concept) => ({
              id: concept.id,
              title: concept.name,
              body: concept.whyItMattersHere ?? concept.shortDefinition
            }))}
            title="Concepts"
          />
        ) : null}
        {sectionActors.length > 0 ? (
          <CompanionList
            items={sectionActors.map((actor) => ({
              id: actor.id,
              title: actor.name,
              body: actor.roleInStory
            }))}
            title="Actors"
          />
        ) : null}
        {sectionSources.length > 0 ? (
          <CompanionList
            items={sectionSources.map((source) => ({
              id: source.id,
              title: source.title,
              body: source.whyIncluded
            }))}
            title="Sources"
          />
        ) : null}
      </div>
    </details>
  );
}

function AnnotatedText({
  segments,
  glossaryTerms,
  onOpenGlossaryTerm
}: {
  segments: AnnotatedTextSegment[];
  glossaryTerms: GlossaryTerm[];
  onOpenGlossaryTerm: (termId: string) => void;
}) {
  return (
    <p>
      {segments.map((segment) => {
        if (!segment.glossaryTermId) {
          return <span key={segment.id}>{segment.text}</span>;
        }

        const glossaryTermId = segment.glossaryTermId;
        const term = glossaryTerms.find(
          (candidate) => candidate.id === glossaryTermId
        );

        return (
          <button
            className="rounded-md bg-oat/70 px-1 font-semibold text-ink underline decoration-clay/50 decoration-2 underline-offset-4 transition hover:bg-oat focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
            key={segment.id}
            onClick={() => {
              onOpenGlossaryTerm(glossaryTermId);
              trackInteraction("clicked_glossary_term", {
                glossaryTermId
              });
            }}
            title={term?.shortDefinition}
            type="button"
          >
            {segment.text}
          </button>
        );
      })}
    </p>
  );
}

type InlineDefinitionProps = {
  term: GlossaryTerm;
  concept?: Concept;
  onClose: () => void;
};

function InlineDefinition({ term, concept, onClose }: InlineDefinitionProps) {
  return (
    <section className="rounded-lg border border-line bg-paper p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
            Definition
          </p>
          <h3 className="mt-1 font-serif text-2xl leading-tight text-ink">
            {term.label}
          </h3>
        </div>
        <button
          className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink/65 transition hover:border-moss"
          onClick={onClose}
          type="button"
        >
          Close
        </button>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/70">
        {term.shortDefinition}
      </p>
      {term.whyItMattersHere ? (
        <p className="mt-3 rounded-lg bg-paper-soft p-3 text-sm leading-6 text-ink/70">
          {term.whyItMattersHere}
        </p>
      ) : null}
      {concept ? (
        <p className="mt-3 text-sm leading-6 text-ink/65">
          <span className="font-semibold text-ink">Related context:</span>{" "}
          {concept.plainLanguageDefinition}
        </p>
      ) : null}
    </section>
  );
}

function ReadingCompanion({
  section,
  concepts,
  actors,
  sources
}: {
  section: StorySection;
  concepts: Concept[];
  actors: Actor[];
  sources: Source[];
}) {
  const panelConcepts = resolveById(concepts, section.relatedConceptIds);
  const panelActors = resolveById(actors, section.relatedActorIds);
  const panelSources = resolveById(sources, section.relatedSourceIds);

  return (
    <div className="space-y-4" aria-live="polite">
      <section className="rounded-lg border border-line bg-paper p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
          Reading companion
        </p>
        <h3 className="mt-2 font-serif text-2xl leading-tight text-ink">
          {section.heading}
        </h3>
        {section.keyTakeaway ? (
          <p className="mt-3 text-sm leading-6 text-ink/70">
            {section.keyTakeaway}
          </p>
        ) : null}
      </section>

      {panelConcepts.length > 0 ? (
        <CompanionList
          items={panelConcepts.map((concept) => ({
            id: concept.id,
            title: concept.name,
            body: concept.whyItMattersHere ?? concept.shortDefinition
          }))}
          title="Concepts nearby"
        />
      ) : null}

      {panelActors.length > 0 ? (
        <CompanionList
          items={panelActors.map((actor) => ({
            id: actor.id,
            title: actor.name,
            body: actor.roleInStory
          }))}
          title="Relevant actors"
        />
      ) : null}

      {panelSources.length > 0 ? (
        <CompanionList
          items={panelSources.map((source) => ({
            id: source.id,
            title: source.title,
            body: source.whyIncluded
          }))}
          title="Source trail"
        />
      ) : null}
    </div>
  );
}

function CompanionList({
  title,
  items
}: {
  title: string;
  items: Array<{ id: string; title: string; body?: string }>;
}) {
  return (
    <section className="rounded-lg border border-line bg-paper p-4">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <div className="mt-3 space-y-3">
        {items.map((item) => (
          <div className="rounded-lg bg-paper-soft p-3" key={item.id}>
            <p className="text-sm font-semibold text-ink">{item.title}</p>
            {item.body ? (
              <p className="mt-1 text-xs leading-5 text-ink/65">
                {item.body}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function useActiveSectionObserver(
  sectionIds: string[],
  onActiveSectionChange: (sectionId: string) => void
) {
  useEffect(() => {
    if (sectionIds.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          onActiveSectionChange(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-18% 0px -58% 0px",
        threshold: [0.15, 0.35, 0.6]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds, onActiveSectionChange]);
}
