import type {
  Concept,
  RawSourceDocument,
  SourceIntakeInput,
  StoryDraft,
  StoryDraftReview
} from "@/src/content-model";
import {
  extractCandidateClaims,
  generateStoryDraft,
  mapConceptRequirements,
  normalizeSourceDocument,
  validateStoryDraft
} from "@/src/article-pipeline";

export function buildRawSourceFromIntake(
  input: SourceIntakeInput
): RawSourceDocument {
  const idBase = slugify(`${input.publisher}-${input.title}`) || "source";

  return {
    id: `raw-${idBase}`,
    url: input.url || undefined,
    title: input.title,
    publisher: input.publisher,
    sourceType: input.sourceType ?? "unknown",
    fetchedAt: new Date().toISOString(),
    rawText: input.pastedText || undefined,
    excerpt: input.pastedText ? input.pastedText.slice(0, 600) : undefined,
    storageStatus: input.storageStatus ?? "excerpt_only",
    editorNotes: input.editorNotes
  };
}

export function buildDraftFromSourceIntake({
  input,
  slug,
  concepts
}: {
  input: SourceIntakeInput;
  slug: string;
  concepts: Concept[];
}): StoryDraft {
  const rawSource = buildRawSourceFromIntake(input);
  const normalizedSource = normalizeSourceDocument(rawSource);
  const candidateClaims = extractCandidateClaims([normalizedSource]);
  const conceptRequirements = mapConceptRequirements(
    [normalizedSource],
    concepts
  );

  return generateStoryDraft({
    slug,
    title: input.title,
    normalizedSources: [normalizedSource],
    candidateClaims,
    conceptRequirements
  });
}

export function buildDraftReviewModel(
  draft: StoryDraft,
  concepts: Concept[]
): StoryDraftReview {
  const validationIssues = validateStoryDraft(draft, concepts);
  const errors = validationIssues.filter(
    (issue) => issue.severity === "error"
  ).length;
  const warnings = validationIssues.filter(
    (issue) => issue.severity === "warning"
  ).length;

  return {
    draft: {
      ...draft,
      validationIssues
    },
    validationSummary: {
      errors,
      warnings,
      canPublish: errors === 0 && Boolean(draft.story)
    },
    contextCheck: draft.story?.contextCheck,
    claimCoverage:
      draft.story?.claims.map((claim) => ({
        claimId: claim.id,
        claimText: claim.claimText,
        sourceCount: claim.sourceIds.length
      })) ?? [],
    sourceCoverage:
      draft.story?.sources.map((source) => ({
        sourceId: source.id,
        title: source.title,
        claimsSupported: source.claimsSupported.length
      })) ?? []
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
