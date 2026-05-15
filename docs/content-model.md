# Clear Content Model

## Purpose

Clear is not just displaying articles. It is building a structured understanding experience around a news event.

The content model defines the reusable building blocks required to turn one complex political story into an experience that includes:

- factual summary
- civic/legal/historical context
- named actors and institutions
- concept explanations
- clickable definitions
- timelines
- sources
- claims
- perspectives
- counterarguments
- lightweight synthesis
- user interaction signals

---

## Core Content Philosophy

Clear should treat a news story as a structured civic-learning object, not as a block of text.

A normal article usually asks:

> What happened?

Clear asks:

> What happened, what context does the user need, who is involved, what concepts matter, what sources support the claims, what serious perspectives exist, and what should the user think through before forming an opinion?

---

## Core Content Units

### Story

The central news event or civic issue being explained.

### Story Section

A structured section within the story, such as “What happened,” “Why it matters,” or “The legal conflict.”

### Annotated Text Segment

A piece of article text that may reference a glossary term, concept, actor, source, or claim.

### Concept

A reusable civic, legal, historical, institutional, economic, or media-literacy idea needed to understand one or more stories.

### Concept Requirement

A story-specific explanation of why a concept matters for the story.

### Glossary Term

A lightweight inline definition attached to complex words or phrases inside the reading experience.

### Actor

A person, group, institution, law, court, agency, affected community, or organization involved in the story.

### Timeline Event

A dated or sequenced event that helps users understand how the story developed.

### Source

A primary, journalistic, legal, academic, advocacy, government, data, or opinion source used to support the story.

### Claim

A factual or interpretive statement that should be traceable to one or more sources.

### Perspective

A structured interpretation of the issue from a serious legal, political, civic, institutional, historical, administrative, or ethical viewpoint.

### Counterargument

The strongest serious objection to a perspective.

### Context Check

A lightweight diagnostic that checks whether the user has enough prerequisite knowledge.

### Synthesis Interaction

A low-friction interaction that helps the user clarify what they understood, what changed, or what they remain unsure about.

### User Interaction Signal

A behavioral or explicit signal used to improve future scaffolding without over-inferring ideology.

---

## Object Relationship Overview

```txt
Story
├── Story Sections
│   └── Annotated Text Segments
│       ├── Glossary Terms
│       ├── Concepts
│       ├── Actors
│       ├── Sources
│       └── Claims
├── Required Concepts
│   ├── Concept Cards
│   ├── Context Check Questions
│   └── Micro-Lessons
├── Actors / Institutions
├── Timeline Events
├── Claims
│   └── Sources
├── Perspectives
│   └── Counterarguments
├── Source Transparency Cards
└── Synthesis Interaction
```

---

## Story Type

```ts
type Story = {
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

  editorialStatus: "draft" | "needs_review" | "published";
};
```

---

## Story Section Type

```ts
type StorySection = {
  id: string;
  storyId: string;
  heading: string;
  sectionType:
    | "summary"
    | "why_it_matters"
    | "background"
    | "timeline_context"
    | "legal_conflict"
    | "decision"
    | "impact"
    | "uncertainty"
    | "perspective_intro";
  order: number;
  body: AnnotatedTextSegment[];
  keyTakeaway?: string;
  relatedConceptIds?: string[];
  relatedActorIds?: string[];
  relatedSourceIds?: string[];
  relatedClaimIds?: string[];
};
```

---

## Annotated Text Segment Type

Use this simpler model for the first prototype:

```ts
type AnnotatedTextSegment = {
  id: string;
  text: string;
  glossaryTermId?: string;
  conceptId?: string;
  actorId?: string;
  sourceId?: string;
  claimId?: string;
};
```

Do not use string-index annotations yet. If multiple annotations are needed, split the text into multiple segments.

---

## Concept Type

```ts
type Concept = {
  id: string;
  name: string;
  domain:
    | "law"
    | "history"
    | "government"
    | "elections"
    | "media_literacy"
    | "economics"
    | "ideology"
    | "statistics"
    | "foreign_policy";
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

---

## Concept Requirement Type

```ts
type ConceptRequirement = {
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

A concept is reusable. A concept requirement is story-specific.

---

## Glossary Term Type

```ts
type GlossaryTerm = {
  id: string;
  label: string;
  aliases: string[];
  shortDefinition: string;
  whyItMattersHere?: string;
  relatedConceptId?: string;
  displayMode: "popover" | "bottom_sheet" | "side_panel";
};
```

Glossary terms are manually curated in the MVP.

Do not auto-detect glossary terms yet.

---

## Actor Type

```ts
type Actor = {
  id: string;
  name: string;
  type:
    | "court"
    | "state_government"
    | "federal_government"
    | "plaintiff"
    | "defendant"
    | "advocacy_group"
    | "law"
    | "affected_group"
    | "judge_or_justice"
    | "agency"
    | "expert"
    | "political_party";
  shortDescription: string;
  roleInStory: string;
  positionSummary?: string;
  whyItMatters: string;
  relatedSourceIds?: string[];
};
```

Each actor card should answer:

1. Who are they?
2. What role do they play?
3. What do they want or argue?
4. Why do they matter?

---

## Timeline Event Type

```ts
type TimelineEvent = {
  id: string;
  storyId: string;
  date?: string;
  displayDate: string;
  title: string;
  description: string;
  significance: string;
  relatedActorIds?: string[];
  relatedSourceIds?: string[];
};
```

The timeline should clarify sequence and causality, not include every legal detail.

---

## Source Type

```ts
type Source = {
  id: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType:
    | "primary"
    | "court_opinion"
    | "statute"
    | "government"
    | "news_reporting"
    | "legal_analysis"
    | "advocacy"
    | "academic"
    | "data"
    | "opinion";
  datePublished?: string;
  url?: string;
  claimsSupported: string[];
  perspectiveOrRole?: string;
  whyIncluded: string;
  limitations?: string;
};
```

Do not use reliability percentages.

---

## Claim Type

```ts
type Claim = {
  id: string;
  storyId: string;
  claimText: string;
  claimType:
    | "factual"
    | "legal_interpretation"
    | "historical_context"
    | "impact_prediction"
    | "perspective_summary"
    | "uncertainty";
  confidenceLevel: "high" | "medium" | "low";
  sourceIds: string[];
  appearsInSectionIds?: string[];
};
```

Impact predictions should be visually distinct from established facts.

---

## Perspective Type

```ts
type Perspective = {
  id: string;
  storyId: string;
  title: string;
  perspectiveType:
    | "legal"
    | "civil_rights"
    | "constitutional"
    | "administrative"
    | "democratic_representation"
    | "partisan_power"
    | "historical"
    | "institutional_legitimacy";
  mainClaim: string;
  underlyingValue: string;
  supportingArgument: string;
  evidenceSummary?: string;
  tradeoff: string;
  strongestCounterargument: Counterargument;
  relatedSourceIds?: string[];
};
```

Every perspective needs a tradeoff and counterargument.

---

## Counterargument Type

```ts
type Counterargument = {
  id: string;
  targetPerspectiveId: string;
  argumentText: string;
  whyItMatters: string;
  whatWouldStrengthenIt?: string;
  whatWouldWeakenIt?: string;
  relatedSourceIds?: string[];
};
```

Counterarguments should be charitable and serious.

---

## Context Check Type

```ts
type ContextCheck = {
  id: string;
  storyId: string;
  title: string;
  description: string;
  questions: ContextCheckQuestion[];
  resultRules: ContextCheckResultRule[];
};

type ContextCheckQuestion = {
  id: string;
  conceptId: string;
  questionText: string;
  answerType: "multiple_choice" | "true_false" | "short_text";
  choices?: string[];
  correctAnswer?: string | number | boolean;
  explanation: string;
};

type ContextCheckResultRule = {
  condition: string;
  recommendedConceptIds: string[];
  message: string;
};
```

The UI should not call this a quiz or show a score-first result.

---

## Synthesis Interaction Type

```ts
type SynthesisInteraction = {
  id: string;
  storyId: string;
  prompt: string;
  interactionType: "single_select" | "multi_select" | "rank" | "optional_text";
  options: SynthesisOption[];
  followUpPrompt?: string;
};

type SynthesisOption = {
  id: string;
  label: string;
  meaning: string;
  updates?: InteractionUpdate[];
};

type InteractionUpdate = {
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
};
```

Do not require typing.

---

## User Interaction Signal Type

```ts
type UserInteractionSignal = {
  id: string;
  userId: string;
  storyId: string;
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
  createdAt: string;
};

type SignalType =
  | "opened_concept"
  | "marked_concept_familiar"
  | "missed_context_question"
  | "clicked_glossary_term"
  | "opened_actor_card"
  | "opened_source"
  | "viewed_perspective"
  | "opened_counterargument"
  | "completed_synthesis"
  | "requested_more_context";
```

Signals should improve scaffolding, not classify ideology.

---

## Louisiana v. Callais Required Content

### Required Concepts

- Voting Rights Act
- Section 2
- Majority-minority district
- Racial gerrymandering
- Racial vote dilution
- Equal Protection Clause
- Strict scrutiny
- Redistricting

### Required Actors

- Supreme Court
- Louisiana Legislature
- Black voters in Louisiana
- challengers to the race-conscious map
- voting-rights plaintiffs/advocates
- Voting Rights Act
- Equal Protection Clause

### Required Perspectives

- Minority representation / voting rights
- Equal protection / race-neutral government
- Election administration / legal clarity
- Democratic power / partisan consequences

### Required Glossary Terms

- Section 2
- racial gerrymandering
- vote dilution
- majority-minority district
- Equal Protection Clause
- strict scrutiny
- compelling interest
- narrowly tailored
- racially polarized voting

---

## Validation Requirements

The validator should check:

- story has a title
- story has at least one required concept
- story has at least one section
- story has sources
- factual claims have source IDs
- perspectives have counterarguments
- glossary terms referenced by text segments exist
- concepts referenced by requirements exist
- source IDs referenced by claims exist
- context check questions reference concept IDs
- synthesis interaction has options
