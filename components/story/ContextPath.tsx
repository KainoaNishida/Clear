import { SectionCard } from "@/components/SectionCard";
import {
  getPrimaryConceptItems,
  getRequiredConcepts
} from "@/components/story/storyUtils";
import type { Concept, ConceptRequirement, Story } from "@/src/content-model";

type ContextPathProps = {
  story: Story;
  concepts: Concept[];
  reviewedConceptIds: string[];
  openedConceptId: string | null;
  onMarkFamiliar: (conceptId: string) => void;
  onOpenConcept: (conceptId: string) => void;
  onStartCheck: () => void;
  onContinue: () => void;
};

export function ContextPath({
  story,
  concepts,
  reviewedConceptIds,
  openedConceptId,
  onMarkFamiliar,
  onOpenConcept,
  onStartCheck,
  onContinue
}: ContextPathProps) {
  const requiredConcepts = getRequiredConcepts(story, concepts);
  const primaryConcepts = getPrimaryConceptItems(requiredConcepts);
  const primaryConceptIds = primaryConcepts.map((item) => item.concept.id);
  const supportingConcepts = requiredConcepts.filter(
    (item) => !primaryConceptIds.includes(item.concept.id)
  );
  const openedSupportingConcept = supportingConcepts.find(
    (item) => item.concept.id === openedConceptId
  )?.concept;

  return (
    <SectionCard
      id="context"
      eyebrow="Context you may need"
      title="The few ideas that unlock the story."
    >
      <div className="space-y-5">
        <p className="max-w-3xl text-base leading-7 text-ink/75">
          Start with the concepts that make the central conflict easier to
          follow. The rest will stay close while you read.
        </p>

        <div className="grid gap-3 lg:grid-cols-2">
          {primaryConcepts.map(({ concept, requirement }, index) => (
            <ConceptCard
              concept={concept}
              isOpen={openedConceptId === concept.id}
              isReviewed={reviewedConceptIds.includes(concept.id)}
              key={concept.id}
              priorityLabel={index < 2 ? "Core tension" : "Helpful context"}
              requirement={requirement}
              onExplainMore={() => onOpenConcept(concept.id)}
              onMarkFamiliar={() => onMarkFamiliar(concept.id)}
            />
          ))}
        </div>

        {supportingConcepts.length > 0 ? (
          <div className="rounded-lg border border-line bg-paper p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Available while reading
                </p>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-ink/65">
                  These ideas matter too, but Clear can bring them in when the
                  article reaches them.
                </p>
              </div>
              <span className="w-fit rounded-full bg-oat/70 px-3 py-1 text-xs font-semibold text-ink/70">
                {supportingConcepts.length} nearby
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {supportingConcepts.map(({ concept }) => (
                <button
                  className="rounded-full border border-line bg-paper-soft px-3 py-1 text-xs font-medium text-ink/70 transition hover:border-moss hover:text-ink focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
                  key={concept.id}
                  onClick={() => onOpenConcept(concept.id)}
                  type="button"
                >
                  {concept.name}
                </button>
              ))}
            </div>
            {openedSupportingConcept ? (
              <div className="mt-4 rounded-lg bg-paper-soft p-3">
                <p className="text-sm font-semibold text-ink">
                  {openedSupportingConcept.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  {openedSupportingConcept.deeperExplanation}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-ink/65">
            {reviewedConceptIds.length} marked familiar. You are ready enough
            to read; extra help will stay available.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            {story.contextCheck ? (
              <button
                className="min-h-11 rounded-lg border border-line bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
                onClick={onStartCheck}
                type="button"
              >
                Check your context
              </button>
            ) : null}
            <button
              className="min-h-11 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={onContinue}
              type="button"
            >
              Ready to read
            </button>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

type ConceptCardProps = {
  concept: Concept;
  requirement?: ConceptRequirement;
  isReviewed: boolean;
  isOpen: boolean;
  priorityLabel?: string;
  onMarkFamiliar: () => void;
  onExplainMore: () => void;
};

function ConceptCard({
  concept,
  requirement,
  isReviewed,
  isOpen,
  priorityLabel,
  onMarkFamiliar,
  onExplainMore
}: ConceptCardProps) {
  return (
    <article className="rounded-lg border border-line bg-paper p-4 transition hover:border-moss/60">
      <div className="flex items-start justify-between gap-3">
        <div>
          {priorityLabel ? (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
              {priorityLabel}
            </p>
          ) : null}
          <h3 className="mt-1 font-serif text-2xl leading-tight text-ink">
            {concept.name}
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isReviewed ? "bg-moss text-paper-soft" : "bg-oat/70 text-ink/65"
          }`}
        >
          {isReviewed ? "Familiar" : requirement?.requiredLevel ?? "context"}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/70">
        {concept.plainLanguageDefinition}
      </p>
      <div className="mt-4 rounded-lg bg-paper-soft p-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
          Why it matters here
        </p>
        <p className="mt-2 text-sm leading-6 text-ink/70">
          {concept.whyItMattersHere ?? requirement?.reason}
        </p>
      </div>
      {isOpen ? (
        <div className="mt-4 space-y-3 border-t border-line pt-4">
          <ConceptDiagram conceptId={concept.id} />
          <p className="text-sm leading-6 text-ink/70">
            {concept.deeperExplanation}
          </p>
          {concept.example ? (
            <div className="rounded-lg bg-paper-soft p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-moss">
                Example
              </p>
              <p className="mt-2 text-sm leading-6 text-ink/70">
                {concept.example}
              </p>
            </div>
          ) : null}
          {concept.commonConfusion ? (
            <p className="text-sm leading-6 text-ink/70">
              <span className="font-semibold text-ink">Common confusion:</span>{" "}
              {concept.commonConfusion}
            </p>
          ) : null}
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          aria-pressed={isReviewed}
          className={`min-h-10 rounded-lg border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper ${
            isReviewed
              ? "border-moss bg-moss text-paper-soft"
              : "border-line bg-paper-soft text-ink hover:border-moss"
          }`}
          onClick={onMarkFamiliar}
          type="button"
        >
          I know this
        </button>
        <button
          aria-expanded={isOpen}
          className="min-h-10 rounded-lg border border-line bg-paper-soft px-4 py-2 text-sm font-semibold text-ink transition hover:border-quiet-blue focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
          onClick={onExplainMore}
          type="button"
        >
          Explain more
        </button>
      </div>
    </article>
  );
}

function ConceptDiagram({ conceptId }: { conceptId: string }) {
  const diagrams: Record<string, Array<{ label: string; tone: string }>> = {
    "concept-racial-gerrymandering": [
      { label: "Race predominates", tone: "bg-clay/15 text-clay" },
      { label: "Strict scrutiny", tone: "bg-oat/70 text-ink" },
      { label: "Careful fit required", tone: "bg-moss/15 text-moss" }
    ],
    "concept-majority-minority-district": [
      { label: "Community", tone: "bg-moss/15 text-moss" },
      { label: "District lines", tone: "bg-oat/70 text-ink" },
      { label: "Electoral opportunity", tone: "bg-quiet-blue/10 text-quiet-blue" }
    ],
    "concept-section-2": [
      { label: "Voting patterns", tone: "bg-paper text-ink" },
      { label: "Dilution risk", tone: "bg-clay/15 text-clay" },
      { label: "Possible remedy", tone: "bg-moss/15 text-moss" }
    ]
  };

  const diagram = diagrams[conceptId];

  if (!diagram) {
    return null;
  }

  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {diagram.map((item, index) => (
        <div
          className={`rounded-lg border border-line px-3 py-2 text-center text-xs font-semibold ${item.tone}`}
          key={item.label}
        >
          <span>{item.label}</span>
          {index < diagram.length - 1 ? (
            <span className="sr-only"> leads to </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
