# Clear Ingestion Pipeline

## Purpose

This document defines the future ingestion and article-generation architecture for Clear.

This is **not** part of the first UI task.

The first prototype should use hard-coded seed data. The ingestion pipeline should be built only after the content model and article renderer work.

---

## Core Principle

Clear should not simply ingest articles and summarize them.

Clear should ingest source material and produce a structured understanding object:

```txt
sources
→ claims
→ concepts
→ actors
→ timeline
→ perspectives
→ counterarguments
→ story sections
→ context check
→ synthesis interaction
```

The output is a `Story` object, not a plain article.

---

## Pipeline Overview

```txt
Source Discovery
  ↓
Raw Source Storage
  ↓
Source Normalization
  ↓
Story Clustering
  ↓
Evidence Extraction
  ↓
Concept Mapping
  ↓
Actor Extraction
  ↓
Timeline Construction
  ↓
Perspective Identification
  ↓
ClearStory Draft Generation
  ↓
Validation
  ↓
Editorial Review
  ↓
Publication
```

---

## Stage 1: Source Discovery

Find candidate source materials for important public-interest stories.

Source types:

- court opinions
- court dockets
- statutes
- government documents
- official press releases
- wire-service reporting
- local reporting
- legal analysis
- advocacy analysis
- academic research
- datasets
- public statements
- interviews
- hearings
- transcripts

MVP rule: for Louisiana v. Callais, source discovery is manual.

---

## Stage 2: Raw Source Storage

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

Rules:

- Store metadata for every source.
- Store full text only when allowed.
- Prefer links and short excerpts for copyrighted news articles.
- Never lose the original URL.

---

## Stage 3: Source Normalization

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

## Stage 4: Story Clustering

```ts
type StoryCluster = {
  id: string;
  canonicalTitle: string;
  topicTags: string[];
  sourceIds: string[];
  eventDate?: string;
  confidence: number;
};
```

MVP rule: create one manual cluster for Louisiana v. Callais.

---

## Stage 5: Evidence Extraction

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

Rules:

- Do not treat predictions as facts.
- Do not present quoted arguments as neutral facts.
- Every extracted claim should preserve source ID.
- Claims should be short and traceable.

---

## Stage 6: Concept Mapping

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

Rules:

- Concepts are not generic tags.
- Each concept must have a story-specific reason.
- Concepts should be limited to what helps comprehension.

---

## Stage 7: Actor Extraction

Actor cards should answer:

1. Who are they?
2. What role do they play?
3. What do they want or argue?
4. Why do they matter?

---

## Stage 8: Timeline Construction

Rules:

- Include only events that help comprehension.
- Prefer sequence and causality over legal completeness.
- Do not turn the timeline into a procedural docket dump.

---

## Stage 9: Perspective Identification

Each perspective needs:

- title
- perspective type
- main claim
- underlying value
- supporting argument
- evidence summary if available
- tradeoff
- strongest counterargument

Do not manufacture equal sides.

---

## Stage 10: ClearStory Draft Generation

Inputs:

- source records
- extracted claims
- concept requirements
- actors
- timeline events
- perspective candidates
- editorial rules
- target schema

Output:

- `Story`

AI can assist with drafting. AI should not be the final authority.

---

## Stage 11: Validation

```ts
type ValidationIssue = {
  severity: "error" | "warning";
  objectId: string;
  message: string;
};
```

Validation rules:

- story has title, summary, and sections
- factual claims have source IDs
- every source has source type and why included
- predictions are labeled as predictions
- perspectives include tradeoffs and counterarguments
- context check questions map to concepts
- no reliability scores
- no unsupported ideology inference

---

## First Pipeline Implementation

Build only a local deterministic skeleton.

Package:

```txt
packages/article-pipeline/
```

Functions:

- `normalizeSourceDocument()`
- `extractCandidateClaims()`
- `mapConceptRequirements()`
- `generateStoryDraft()`
- `validateStoryDraft()`

MVP behavior:

- operate on local fixtures
- return deterministic outputs
- no external fetches
- no AI calls
- no database
