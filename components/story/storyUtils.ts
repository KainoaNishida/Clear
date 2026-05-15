import type {
  Claim,
  Concept,
  ConceptRequirement,
  Perspective,
  Story
} from "@/src/content-model";

export type IdentifiedItem = {
  id: string;
};

export type RequiredConceptItem = {
  concept: Concept;
  requirement: ConceptRequirement;
};

export function resolveById<T extends IdentifiedItem>(
  items: T[],
  ids: string[] = []
) {
  return ids
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is T => Boolean(item));
}

export function getRequiredConcepts(story: Story, concepts: Concept[]) {
  return story.requiredConcepts
    .map((requirement) => {
      const concept = concepts.find(
        (candidate) => candidate.id === requirement.conceptId
      );

      return concept ? { concept, requirement } : null;
    })
    .filter((item): item is RequiredConceptItem => Boolean(item));
}

export function getPrimaryConceptItems(items: RequiredConceptItem[]) {
  const blockingItems = items.filter((item) => item.requirement.isBlocking);
  const source = blockingItems.length > 0 ? blockingItems : items;

  return source.slice(0, 5);
}

export function getReaderPromise(story: Story) {
  return `Understand the context, actors, sources, and tradeoffs behind ${story.shortTitle}.`;
}

export function isContextAnswerHelpful(
  correctAnswer: string | number | boolean | undefined,
  answer: string | undefined
) {
  if (correctAnswer === undefined || answer === undefined) {
    return false;
  }

  return String(correctAnswer) === answer;
}

export function uniqueStrings(values: string[]) {
  return Array.from(new Set(values));
}

export function formatMachineLabel(value: string) {
  return value.replace(/_/g, " ");
}

export function getClaimTypeLabel(claimType: Claim["claimType"]) {
  const labels: Record<Claim["claimType"], string> = {
    factual: "Fact",
    legal_interpretation: "Legal interpretation",
    historical_context: "Historical context",
    impact_prediction: "Prediction",
    perspective_summary: "Perspective summary",
    uncertainty: "Uncertainty"
  };

  return labels[claimType];
}

export function getClaimTypeClassName(claimType: Claim["claimType"]) {
  const classNames: Record<Claim["claimType"], string> = {
    factual: "border-moss/40 bg-oat/70 text-ink",
    legal_interpretation: "border-quiet-blue/40 bg-paper text-quiet-blue",
    historical_context: "border-clay/40 bg-paper text-clay",
    impact_prediction: "border-clay/40 bg-oat/50 text-clay",
    perspective_summary: "border-line bg-paper text-ink/70",
    uncertainty: "border-line bg-paper-soft text-ink/65"
  };

  return classNames[claimType];
}

export function getPerspectiveFraming(perspective: Perspective) {
  const labels: Record<Perspective["perspectiveType"], string> = {
    legal: "Legal argument",
    civil_rights: "Voting-rights remedy",
    constitutional: "Race-classification limit",
    administrative: "State administrability",
    democratic_representation: "Representation consequences",
    partisan_power: "Partisan power",
    historical: "Historical lens",
    institutional_legitimacy: "Institutional legitimacy"
  };

  return labels[perspective.perspectiveType];
}
