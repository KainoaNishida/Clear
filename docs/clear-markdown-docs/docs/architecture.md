# Clear Architecture

## Purpose

This document defines the architecture for Clear’s first vertical slice and the system it should grow into.

The immediate goal is to build one excellent hard-coded story experience for **Louisiana v. Callais**.

The long-term goal is to build a content pipeline that can ingest sources, map concepts, extract claims, generate structured drafts, validate evidence, and publish contextual story experiences.

---

## Architectural Principle

Clear should be built as a **structured content system**, not as a normal article renderer.

A normal news app might have:

```txt
Article
  title
  author
  body
  image
```

Clear needs:

```txt
Story
  overview
  required concepts
  article sections
  annotated text
  glossary terms
  actors
  timeline
  sources
  claims
  perspectives
  counterarguments
  context check
  synthesis interaction
```

---

## Three-Layer Architecture

### 1. Reading App

The user-facing experience.

Responsibilities:

- render story overview
- guide user through context path
- run optional context check
- show readiness screen
- render article sections
- support inline definitions
- show actor/institution cards
- show timeline
- show source transparency
- show perspectives and counterarguments
- collect lightweight synthesis

### 2. Content OS

The structured content model and editorial objects.

Responsibilities:

- define story schema
- define concept schema
- define source and claim schema
- define perspective/counterargument schema
- define glossary terms
- define validation rules
- preserve source transparency

### 3. Ingestion + Generation Pipeline

The future backend process that turns external source material into a Clear story draft.

Responsibilities:

- discover sources
- store raw source metadata
- normalize source documents
- cluster sources into story candidates
- extract candidate claims
- map story to concepts
- draft structured story object
- validate claims and sources
- prepare editorial review
- publish story

---

## MVP Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui where useful

### Packages

- `packages/content-model`
- `packages/content-seed`
- `packages/article-pipeline`

### Data

Start with hard-coded local data.

Do not add a database until the hard-coded content contract is stable.

---

## Proposed Repo Structure

```txt
clear/
  AGENTS.md
  README.md
  PLAN.md

  docs/
    product-thesis.md
    architecture.md
    content-model.md
    vertical-slice.md
    data-contract.md
    component-spec.md
    ingestion-pipeline.md
    codex-workflow.md
    editorial-guidelines.md

  apps/
    web/
      app/
        story/
          louisiana-v-callais/
            page.tsx
      components/
        story/
          StoryOverview.tsx
          ContextPath.tsx
          ContextCheck.tsx
          ReadinessScreen.tsx
          ArticleReader.tsx
          InlineDefinition.tsx
          ActorCard.tsx
          ActorGrid.tsx
          Timeline.tsx
          SourceCard.tsx
          SourceTransparency.tsx
          PerspectiveCard.tsx
          PerspectiveComparison.tsx
          CounterargumentPanel.tsx
          SynthesisInteraction.tsx

  packages/
    content-model/
    content-seed/
    article-pipeline/
```

---

## Development Order

1. Content model
2. Seed data
3. Story renderer
4. Context-first flow
5. Inline definitions
6. Actors, sources, timeline, perspectives
7. Pipeline skeleton
8. Editorial preview
9. Database
10. Live ingestion

---

## Long-Term System Flow

```txt
External Sources
  ↓
Source Discovery
  ↓
Raw Source Store
  ↓
Source Normalizer
  ↓
Story Clusterer
  ↓
Evidence + Claim Extractor
  ↓
Concept Mapper
  ↓
ClearStory Draft Generator
  ↓
Validator
  ↓
Editorial Review
  ↓
Published Story
  ↓
Reading App
  ↓
User Interaction Signals
  ↓
Future Context Personalization
```

---

## Source Discovery

Future source discovery may include:

- official court opinions
- court dockets
- statutes
- government pages
- wire-service reporting
- legal analysis
- advocacy analysis
- academic or policy research
- datasets
- public statements

For the MVP, source discovery is manual.

---

## Raw Source Store

Potential object:

```ts
type RawSourceDocument = {
  id: string;
  url: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType: SourceType;
  fetchedAt: string;
  publishedAt?: string;
  rawText?: string;
  excerpt?: string;
  storageStatus: "metadata_only" | "excerpt_only" | "full_text_allowed";
};
```

---

## Source Normalization

All source documents should normalize into a common internal format:

```ts
type SourceRecord = {
  id: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType: SourceType;
  url?: string;
  datePublished?: string;
  claimsSupported: string[];
  perspectiveOrRole?: string;
  whyIncluded: string;
  limitations?: string;
};
```

---

## Evidence Extraction

```ts
type ExtractedClaim = {
  id: string;
  sourceId: string;
  text: string;
  claimType:
    | "reported_fact"
    | "legal_interpretation"
    | "historical_context"
    | "impact_prediction"
    | "quoted_argument"
    | "uncertainty";
  confidence: "high" | "medium" | "low";
  needsEditorialReview: boolean;
};
```

---

## Validation Rules

Before publication, a story should pass validation:

- every factual claim has at least one source
- every source has a type
- every source has `whyIncluded`
- impact predictions are labeled as predictions
- perspectives include tradeoffs
- perspectives include counterarguments
- context check questions map to concepts
- glossary terms are manually defined
- no source reliability percentage
- no unsupported ideology inference

---

## MVP Architecture Decision

For the first build:

Use:

```txt
hard-coded source bundle
→ hard-coded ClearStory
→ typed renderer
→ local interaction state
```

Do not use:

```txt
live ingestion
→ AI generation
→ database
→ personalization
```

The first goal is to make one story experience excellent.
