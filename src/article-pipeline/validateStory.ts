import type { Concept, Story, ValidationIssue } from "@/src/content-model";

type ValidationContext = {
  story: Story;
  concepts: Concept[];
};

export function validateStory({
  story,
  concepts
}: ValidationContext): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const conceptIds = new Set(concepts.map((concept) => concept.id));
  const actorIds = new Set(story.actors.map((actor) => actor.id));
  const claimIds = new Set(story.claims.map((claim) => claim.id));
  const sourceIds = new Set(story.sources.map((source) => source.id));
  const glossaryIds = new Set(story.glossaryTerms.map((term) => term.id));

  addRequiredIssue(issues, story.id, "story_title", story.title, "Story must have a title.");
  addRequiredIssue(issues, story.id, "story_summary", story.summary, "Story must have a summary.");

  if (story.sections.length === 0) {
    addIssue(issues, "error", story.id, "story_sections", "Story must have at least one section.");
  }

  if (story.requiredConcepts.length === 0) {
    addIssue(issues, "error", story.id, "required_concepts", "Story must have at least one required concept.");
  }

  if (story.sources.length === 0) {
    addIssue(issues, "error", story.id, "story_sources", "Story must include sources.");
  }

  for (const requirement of story.requiredConcepts) {
    if (!conceptIds.has(requirement.conceptId)) {
      addIssue(
        issues,
        "error",
        requirement.conceptId,
        "required_concept_exists",
        `Required concept "${requirement.name}" does not exist in the concept library.`
      );
    }
  }

  for (const source of story.sources) {
    addRequiredIssue(
      issues,
      source.id,
      "source_type",
      source.sourceType,
      `Source "${source.title}" must have a source type.`
    );
    addRequiredIssue(
      issues,
      source.id,
      "source_why_included",
      source.whyIncluded,
      `Source "${source.title}" must explain why it is included.`
    );

    for (const claimId of source.claimsSupported) {
      if (!claimIds.has(claimId)) {
        addIssue(
          issues,
          "error",
          source.id,
          "source_claim_reference",
          `Source "${source.title}" references missing claim "${claimId}".`
        );
      }
    }
  }

  for (const claim of story.claims) {
    if (claim.claimType === "factual" && claim.sourceIds.length === 0) {
      addIssue(
        issues,
        "error",
        claim.id,
        "factual_claim_source_required",
        `Factual claim "${claim.claimText}" must have at least one source.`
      );
    }

    if (claim.claimType === "impact_prediction") {
      addIssue(
        issues,
        "warning",
        claim.id,
        "impact_prediction_label",
        "Impact prediction should remain visually distinct from established facts."
      );
    }

    for (const sourceId of claim.sourceIds) {
      if (!sourceIds.has(sourceId)) {
        addIssue(
          issues,
          "error",
          claim.id,
          "claim_source_reference",
          `Claim "${claim.id}" references missing source "${sourceId}".`
        );
      }
    }
  }

  for (const section of story.sections) {
    checkReferences(issues, section.id, "section_concept_reference", section.relatedConceptIds, conceptIds, "concept");
    checkReferences(issues, section.id, "section_actor_reference", section.relatedActorIds, actorIds, "actor");
    checkReferences(issues, section.id, "section_source_reference", section.relatedSourceIds, sourceIds, "source");
    checkReferences(issues, section.id, "section_claim_reference", section.relatedClaimIds, claimIds, "claim");

    for (const segment of section.body) {
      if (segment.glossaryTermId && !glossaryIds.has(segment.glossaryTermId)) {
        addIssue(
          issues,
          "error",
          segment.id,
          "segment_glossary_reference",
          `Text segment references missing glossary term "${segment.glossaryTermId}".`
        );
      }
      if (segment.conceptId && !conceptIds.has(segment.conceptId)) {
        addIssue(
          issues,
          "error",
          segment.id,
          "segment_concept_reference",
          `Text segment references missing concept "${segment.conceptId}".`
        );
      }
      if (segment.actorId && !actorIds.has(segment.actorId)) {
        addIssue(
          issues,
          "error",
          segment.id,
          "segment_actor_reference",
          `Text segment references missing actor "${segment.actorId}".`
        );
      }
      if (segment.sourceId && !sourceIds.has(segment.sourceId)) {
        addIssue(
          issues,
          "error",
          segment.id,
          "segment_source_reference",
          `Text segment references missing source "${segment.sourceId}".`
        );
      }
      if (segment.claimId && !claimIds.has(segment.claimId)) {
        addIssue(
          issues,
          "error",
          segment.id,
          "segment_claim_reference",
          `Text segment references missing claim "${segment.claimId}".`
        );
      }
    }
  }

  const annotatedSegments = story.sections.flatMap((section) => section.body);
  const glossarySegmentCount = annotatedSegments.filter(
    (segment) => segment.glossaryTermId
  ).length;
  if (
    annotatedSegments.length > 0 &&
    glossarySegmentCount / annotatedSegments.length > 0.4
  ) {
    addIssue(
      issues,
      "warning",
      story.id,
      "excessive_glossary_highlighting",
      "More than 40% of article segments are glossary-highlighted; inline definitions may feel too dense."
    );
  }

  for (const perspective of story.perspectives) {
    addRequiredIssue(
      issues,
      perspective.id,
      "perspective_tradeoff",
      perspective.tradeoff,
      `Perspective "${perspective.title}" must include a tradeoff.`
    );
    if (!perspective.strongestCounterargument?.argumentText) {
      addIssue(
        issues,
        "error",
        perspective.id,
        "perspective_counterargument",
        `Perspective "${perspective.title}" must include a serious counterargument.`
      );
    }
  }

  for (const question of story.contextCheck?.questions ?? []) {
    if (!conceptIds.has(question.conceptId)) {
      addIssue(
        issues,
        "error",
        question.id,
        "context_question_concept_reference",
        `Context check question references missing concept "${question.conceptId}".`
      );
    }
  }

  if (
    story.synthesisInteraction &&
    story.synthesisInteraction.options.length === 0
  ) {
    addIssue(
      issues,
      "error",
      story.synthesisInteraction.id,
      "synthesis_options",
      "Synthesis interaction must include at least one option."
    );
  }

  if (hasReliabilityScoring(story)) {
    addIssue(
      issues,
      "error",
      story.id,
      "no_reliability_scores",
      "Clear must not use source reliability percentages or scoring labels."
    );
  }

  return issues;
}

function addIssue(
  issues: ValidationIssue[],
  severity: ValidationIssue["severity"],
  objectId: string,
  ruleId: string,
  message: string
) {
  issues.push({
    id: `${ruleId}-${objectId}`,
    severity,
    objectId,
    ruleId,
    message
  });
}

function addRequiredIssue(
  issues: ValidationIssue[],
  objectId: string,
  ruleId: string,
  value: string | undefined,
  message: string
) {
  if (!value || value.trim().length === 0) {
    addIssue(issues, "error", objectId, ruleId, message);
  }
}

function checkReferences(
  issues: ValidationIssue[],
  objectId: string,
  ruleId: string,
  references: string[] | undefined,
  validIds: Set<string>,
  label: string
) {
  for (const reference of references ?? []) {
    if (!validIds.has(reference)) {
      addIssue(
        issues,
        "error",
        objectId,
        ruleId,
        `Object "${objectId}" references missing ${label} "${reference}".`
      );
    }
  }
}

function hasReliabilityScoring(value: unknown): boolean {
  if (!value || typeof value !== "object") {
    return false;
  }

  return Object.entries(value).some(([key, nested]) => {
    const normalizedKey = key.toLowerCase();

    if (
      normalizedKey.includes("reliability") ||
      normalizedKey.includes("trustscore") ||
      normalizedKey.includes("source_score")
    ) {
      return true;
    }

    if (typeof nested === "string") {
      const normalizedValue = nested.toLowerCase();
      return (
        normalizedValue.includes("reliability:") ||
        normalizedValue.includes("trustworthy score")
      );
    }

    if (Array.isArray(nested)) {
      return nested.some((item) => hasReliabilityScoring(item));
    }

    return hasReliabilityScoring(nested);
  });
}
