export type ConceptDomain =
  | "law"
  | "history"
  | "government"
  | "elections"
  | "media_literacy"
  | "economics"
  | "ideology"
  | "statistics"
  | "foreign_policy";

export type ConceptRequiredLevel = "basic" | "intermediate" | "advanced";

export type ConceptSuggestedUserAction =
  | "show_card"
  | "check_understanding"
  | "optional_deep_dive";

export type GlossaryDisplayMode = "popover" | "bottom_sheet" | "side_panel";

export type ExternalResource = {
  id: string;
  title: string;
  url: string;
  publisher?: string;
  description?: string;
};

export type Concept = {
  id: string;
  name: string;
  domain: ConceptDomain;
  shortDefinition: string;
  plainLanguageDefinition: string;
  whyItMattersGenerally: string;
  whyItMattersHere?: string;
  deeperExplanation: string;
  example?: string;
  nonExample?: string;
  commonConfusion?: string;
  prerequisites: string[];
  relatedConcepts: string[];
  externalResources?: ExternalResource[];
};

export type ConceptRequirement = {
  conceptId: string;
  name: string;
  requiredLevel: ConceptRequiredLevel;
  reason: string;
  isBlocking: boolean;
  suggestedUserAction: ConceptSuggestedUserAction;
};

export type GlossaryTerm = {
  id: string;
  label: string;
  aliases: string[];
  shortDefinition: string;
  whyItMattersHere?: string;
  relatedConceptId?: string;
  displayMode: GlossaryDisplayMode;
};
