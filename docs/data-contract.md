# Clear Data Contract

## Purpose

This document defines the implementation-facing TypeScript data contract for the Clear vertical slice.

Codex should use this document when creating:

- `packages/content-model`
- `packages/content-seed`
- story rendering components
- article pipeline validation

---

## Naming Conventions

Use camelCase for TypeScript fields.

Use stable string IDs.

Examples:

```ts
"story-louisiana-v-callais"
"concept-section-2"
"glossary-strict-scrutiny"
"source-supreme-court-opinion"
"claim-vra-central"
```

---

## Primary Exports

`packages/content-model/src/index.ts` should export:

```ts
export * from "./story";
export * from "./concept";
export * from "./source";
export * from "./perspective";
export * from "./interaction";
```

---

## Core Types

```ts
export type Story = {
  id: string;
  title: string;
  shortTitle: string;
  dek: string;
  canonicalEventDate?: string;
  publishedAt: string;
  updatedAt: string;
  domain: StoryDomain[];
  topicTags: string[];
  contextLevel: ContextLevel;
  estimatedReadTimeMinutes: number;
  summary: string;
  whyItMatters: string;
  centralQuestion: string;
  requiredConcepts: ConceptRequirement[];
  sections: StorySection[];
  actors: Actor[];
  timeline: TimelineEvent[];
  claims: Claim[];
  perspectives: Perspective[];
  sources: Source[];
  glossaryTerms: GlossaryTerm[];
  contextCheck?: ContextCheck;
  synthesisInteraction?: SynthesisInteraction;
  editorialStatus: EditorialStatus;
};
```

```ts
export type StoryDomain =
  | "voting_rights"
  | "elections"
  | "supreme_court"
  | "constitutional_law"
  | "civil_rights"
  | "economics"
  | "immigration"
  | "foreign_policy"
  | "healthcare"
  | "climate"
  | "regulation"
  | "media_literacy";

export type ContextLevel = "low" | "medium" | "high";
export type EditorialStatus = "draft" | "needs_review" | "published";
```

```ts
export type StorySection = {
  id: string;
  storyId: string;
  heading: string;
  sectionType: StorySectionType;
  order: number;
  body: AnnotatedTextSegment[];
  keyTakeaway?: string;
  relatedConceptIds?: string[];
  relatedActorIds?: string[];
  relatedSourceIds?: string[];
  relatedClaimIds?: string[];
};
```

```ts
export type AnnotatedTextSegment = {
  id: string;
  text: string;
  glossaryTermId?: string;
  conceptId?: string;
  actorId?: string;
  sourceId?: string;
  claimId?: string;
};
```

```ts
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
```

```ts
export type ConceptRequirement = {
  conceptId: string;
  name: string;
  requiredLevel: "basic" | "intermediate" | "advanced";
  reason: string;
  isBlocking: boolean;
  suggestedUserAction:
    | "show_card"
    | "check_understanding"
    | "optional_deep_dive";
};
```

```ts
export type GlossaryTerm = {
  id: string;
  label: string;
  aliases: string[];
  shortDefinition: string;
  whyItMattersHere?: string;
  relatedConceptId?: string;
  displayMode: "popover" | "bottom_sheet" | "side_panel";
};
```

```ts
export type Actor = {
  id: string;
  name: string;
  type: ActorType;
  shortDescription: string;
  roleInStory: string;
  positionSummary?: string;
  whyItMatters: string;
  relatedSourceIds?: string[];
};
```

```ts
export type Source = {
  id: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType: SourceType;
  datePublished?: string;
  url?: string;
  claimsSupported: string[];
  perspectiveOrRole?: string;
  whyIncluded: string;
  limitations?: string;
};
```

```ts
export type Claim = {
  id: string;
  storyId: string;
  claimText: string;
  claimType: ClaimType;
  confidenceLevel: "high" | "medium" | "low";
  sourceIds: string[];
  appearsInSectionIds?: string[];
};
```

```ts
export type Perspective = {
  id: string;
  storyId: string;
  title: string;
  perspectiveType: PerspectiveType;
  mainClaim: string;
  underlyingValue: string;
  supportingArgument: string;
  evidenceSummary?: string;
  tradeoff: string;
  strongestCounterargument: Counterargument;
  relatedSourceIds?: string[];
};
```

```ts
export type Counterargument = {
  id: string;
  targetPerspectiveId: string;
  argumentText: string;
  whyItMatters: string;
  whatWouldStrengthenIt?: string;
  whatWouldWeakenIt?: string;
  relatedSourceIds?: string[];
};
```

```ts
export type ContextCheck = {
  id: string;
  storyId: string;
  title: string;
  description: string;
  questions: ContextCheckQuestion[];
  resultRules: ContextCheckResultRule[];
};
```

```ts
export type ContextCheckQuestion = {
  id: string;
  conceptId: string;
  questionText: string;
  answerType: "multiple_choice" | "true_false" | "short_text";
  choices?: string[];
  correctAnswer?: string | number | boolean;
  explanation: string;
};
```

```ts
export type ContextCheckResultRule = {
  condition: string;
  recommendedConceptIds: string[];
  message: string;
};
```

```ts
export type SynthesisInteraction = {
  id: string;
  storyId: string;
  prompt: string;
  interactionType: "single_select" | "multi_select" | "rank" | "optional_text";
  options: SynthesisOption[];
  followUpPrompt?: string;
};
```

```ts
export type SynthesisOption = {
  id: string;
  label: string;
  meaning: string;
  updates?: InteractionUpdate[];
};
```

```ts
export type InteractionUpdate = {
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
};
```

```ts
export type UserInteractionSignal = {
  id: string;
  userId: string;
  storyId: string;
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
  createdAt: string;
};
```

---

## Validation Requirements

The validator should check:

- story has title, summary, and sections
- story has at least one required concept
- story has sources
- factual claims have source IDs
- all referenced source IDs exist
- all referenced concept IDs exist
- all referenced glossary term IDs exist
- perspectives include tradeoffs and counterarguments
- context check questions reference concept IDs
- synthesis interaction has options
