import type {
  Concept,
  ConceptRequirement,
  NormalizedSourceDocument
} from "@/src/content-model";

export function mapConceptRequirements(
  sources: NormalizedSourceDocument[],
  concepts: Concept[]
): ConceptRequirement[] {
  const sourceText = sources
    .map((source) => `${source.title} ${source.normalizedText} ${source.excerpt ?? ""}`)
    .join(" ")
    .toLowerCase();

  const matches = concepts.filter((concept) =>
    sourceText.includes(concept.name.toLowerCase())
  );
  const selected = matches.length > 0 ? matches : concepts.slice(0, 4);

  return selected.slice(0, 8).map((concept, index) => ({
    conceptId: concept.id,
    name: concept.name,
    requiredLevel: index < 3 ? "basic" : "intermediate",
    reason:
      concept.whyItMattersHere ??
      `This concept appears in the source bundle and may affect how readers understand the story.`,
    isBlocking: index < 4,
    suggestedUserAction: index < 3 ? "show_card" : "optional_deep_dive"
  }));
}
