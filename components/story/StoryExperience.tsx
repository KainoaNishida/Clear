"use client";

import { useState } from "react";

import { ArticleReader } from "@/components/story/ArticleReader";
import { ActorGrid, Timeline } from "@/components/story/ActorsTimeline";
import { ContextCheck } from "@/components/story/ContextCheck";
import { ContextPath } from "@/components/story/ContextPath";
import { PerspectiveComparison } from "@/components/story/Perspectives";
import { ReadinessScreen } from "@/components/story/ReadinessScreen";
import { SourceTransparency } from "@/components/story/SourceTransparency";
import { StoryOverview } from "@/components/story/StoryOverview";
import { StoryStageNav } from "@/components/story/StoryStageNav";
import { SynthesisInteraction } from "@/components/story/SynthesisInteraction";
import type { ContextCheckResult, StoryStage } from "@/components/story/types";
import type { Concept, Story } from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type StoryExperienceProps = {
  story: Story;
  concepts: Concept[];
};

export function StoryExperience({ story, concepts }: StoryExperienceProps) {
  const [stage, setStage] = useState<StoryStage>("overview");
  const [reviewedConceptIds, setReviewedConceptIds] = useState<string[]>([]);
  const [openedConceptId, setOpenedConceptId] = useState<string | null>(null);
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [contextCheckResult, setContextCheckResult] =
    useState<ContextCheckResult | null>(null);

  function markConceptFamiliar(conceptId: string) {
    setReviewedConceptIds((current) => {
      if (current.includes(conceptId)) {
        return current.filter((id) => id !== conceptId);
      }

      trackInteraction("marked_concept_familiar", { conceptId });
      return [...current, conceptId];
    });
  }

  function openConcept(conceptId: string) {
    setOpenedConceptId((current) => (current === conceptId ? null : conceptId));
    trackInteraction("opened_concept", { conceptId });
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 lg:py-10">
      <StoryStageNav stage={stage} />

      {stage === "overview" ? (
        <StoryOverview
          story={story}
          onContinue={() => setStage("context")}
          onSkipToArticle={() => setStage("article")}
        />
      ) : null}

      {stage === "context" ? (
        <ContextPath
          concepts={concepts}
          openedConceptId={openedConceptId}
          reviewedConceptIds={reviewedConceptIds}
          story={story}
          onContinue={() => setStage("readiness")}
          onMarkFamiliar={markConceptFamiliar}
          onOpenConcept={openConcept}
          onStartCheck={() => setStage("context_check")}
        />
      ) : null}

      {stage === "context_check" && story.contextCheck ? (
        <ContextCheck
          contextCheck={story.contextCheck}
          onComplete={(result) => {
            setContextCheckResult(result);
            setReviewedConceptIds((current) =>
              Array.from(new Set([...current, ...result.understoodConceptIds]))
            );
            setStage("readiness");
          }}
          onSkip={() => setStage("readiness")}
        />
      ) : null}

      {stage === "readiness" ? (
        <ReadinessScreen
          concepts={concepts}
          contextCheckResult={contextCheckResult}
          reviewedConceptIds={reviewedConceptIds}
          story={story}
          onRead={() => setStage("article")}
          onReviewContext={() => setStage("context")}
        />
      ) : null}

      {stage === "article" ? (
        <div className="space-y-8">
          <ArticleReader
            concepts={concepts}
            selectedTermId={selectedTermId}
            story={story}
            onOpenGlossaryTerm={setSelectedTermId}
          />
          <ActorGrid actors={story.actors} />
          <Timeline events={story.timeline} />
          <PerspectiveComparison perspectives={story.perspectives} />
          <SourceTransparency claims={story.claims} sources={story.sources} />
          <div className="flex justify-end border-t border-line pt-5">
            <button
              className="min-h-11 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={() => setStage("synthesis")}
              type="button"
            >
              Continue
            </button>
          </div>
        </div>
      ) : null}

      {stage === "synthesis" && story.synthesisInteraction ? (
        <SynthesisInteraction
          interaction={story.synthesisInteraction}
          onComplete={() => undefined}
        />
      ) : null}
    </main>
  );
}
