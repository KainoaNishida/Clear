import type {
  Concept,
  ExtractedClaim,
  NormalizedSourceDocument,
  StoryDraft,
  ValidationIssue
} from "@/src/content-model";

export type DraftGenerationInput = {
  slug: string;
  title: string;
  sources: NormalizedSourceDocument[];
  concepts: Concept[];
  editorialRules: string[];
};

export type ClearAiProvider = {
  generateStructuredDraft(input: DraftGenerationInput): Promise<StoryDraft>;
  extractCandidateClaims(
    sources: NormalizedSourceDocument[]
  ): Promise<ExtractedClaim[]>;
  mapConceptRequirements(
    sources: NormalizedSourceDocument[],
    concepts: Concept[]
  ): Promise<StoryDraft["conceptRequirements"]>;
  identifyActorsAndTimeline(
    input: DraftGenerationInput
  ): Promise<Pick<StoryDraft, "suggestedActors" | "suggestedTimeline">>;
  suggestPerspectives(
    input: DraftGenerationInput
  ): Promise<StoryDraft["suggestedPerspectives"]>;
  validateAgainstEditorialRules(draft: StoryDraft): Promise<ValidationIssue[]>;
};

export function createUnavailableAiProvider(): ClearAiProvider {
  async function unavailable(): Promise<never> {
    throw new Error(
      "No AI provider is configured. Wire a provider behind ClearAiProvider before calling AI-assisted drafting."
    );
  }

  return {
    generateStructuredDraft: unavailable,
    extractCandidateClaims: unavailable,
    mapConceptRequirements: unavailable,
    identifyActorsAndTimeline: unavailable,
    suggestPerspectives: unavailable,
    validateAgainstEditorialRules: unavailable
  };
}
