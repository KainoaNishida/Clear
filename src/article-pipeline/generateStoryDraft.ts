import type {
  ConceptRequirement,
  ExtractedClaim,
  NormalizedSourceDocument,
  StoryDraft
} from "@/src/content-model";

export function generateStoryDraft({
  slug,
  title,
  normalizedSources,
  candidateClaims,
  conceptRequirements
}: {
  slug: string;
  title: string;
  normalizedSources: NormalizedSourceDocument[];
  candidateClaims: ExtractedClaim[];
  conceptRequirements: ConceptRequirement[];
}): StoryDraft {
  const now = new Date().toISOString();

  return {
    id: `draft-${slug}`,
    slug,
    title,
    status: "needs_review",
    sourceDocumentIds: normalizedSources.map((source) => source.rawSourceId),
    normalizedSources,
    candidateClaims,
    conceptRequirements,
    suggestedActors: [],
    suggestedTimeline: [],
    suggestedPerspectives: [],
    validationIssues: [
      {
        id: `issue-${slug}-human-review`,
        severity: "warning",
        objectId: `draft-${slug}`,
        ruleId: "human_review_required",
        message: "AI or deterministic draft output must be approved by an editor before publication."
      }
    ],
    createdAt: now,
    updatedAt: now
  };
}
