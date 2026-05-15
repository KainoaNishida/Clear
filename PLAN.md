# Clear Implementation Plan

## Purpose

This plan defines the implementation path for the first Clear vertical slice: a hard-coded Louisiana v. Callais story experience.

The goal is not to build a full production news platform yet. The goal is to prove that Clear can render one complex public-interest story as a structured understanding experience.

---

## Guiding Rule

Build the article experience and content contract first.

Do not start with:

- live ingestion
- database
- authentication
- AI calls
- recommendation systems
- ideology modeling

---

## Phase 0 — Repo Documentation

### Goal

Create persistent instructions and project docs Codex needs before implementation.

### Files

```txt
AGENTS.md
README.md
PLAN.md
docs/product-thesis.md
docs/architecture.md
docs/content-model.md
docs/vertical-slice.md
docs/data-contract.md
docs/component-spec.md
docs/ingestion-pipeline.md
docs/codex-workflow.md
docs/editorial-guidelines.md
```

### Acceptance Criteria

- Codex has clear repo instructions.
- Product direction is documented.
- Build order is explicit.
- Non-goals are explicit.
- The first vertical slice is clearly scoped.

---

## Phase 1 — Content Model Package

### Goal

Create reusable TypeScript types for Clear content objects.

### Package

```txt
packages/content-model/
```

### Required Types

- `Story`
- `StorySection`
- `AnnotatedTextSegment`
- `Concept`
- `ConceptRequirement`
- `GlossaryTerm`
- `Actor`
- `TimelineEvent`
- `Source`
- `Claim`
- `Perspective`
- `Counterargument`
- `ContextCheck`
- `ContextCheckQuestion`
- `ContextCheckResultRule`
- `SynthesisInteraction`
- `SynthesisOption`
- `UserInteractionSignal`

### Non-Goals

- Do not build UI.
- Do not add database models.
- Do not add API routes.
- Do not add ingestion.
- Do not call AI APIs.

### Acceptance Criteria

- Types are exported from `packages/content-model`.
- Types support the Louisiana v. Callais vertical slice.
- Types prevent single-blob article modeling.
- TypeScript passes.

---

## Phase 2 — Seed Story Data

### Goal

Create one hard-coded story object for Louisiana v. Callais.

### Package

```txt
packages/content-seed/
```

### Required Content

The seed story should include:

- title
- dek
- summary
- why it matters
- central question
- required concepts
- story sections
- annotated text segments
- glossary terms
- actors
- timeline events
- sources
- claims
- perspectives
- counterarguments
- context check
- synthesis interaction

### Non-Goals

- Do not fetch real data.
- Do not build an admin UI.
- Do not build AI generation.
- Do not build automatic glossary detection.

### Acceptance Criteria

- Story object conforms to the `Story` type.
- Story uses structured sections, not one markdown blob.
- Major claims reference source IDs.
- Glossary terms are manually curated.
- Context check recommends concepts rather than showing a score.

---

## Phase 3 — Web App Scaffold

### Goal

Create the Next.js app and render the seed story.

### App

```txt
apps/web/
```

### Route

```txt
/story/louisiana-v-callais
```

### Components

- `StoryOverview`
- `ContextPath`
- `ArticleReader`
- `SourceTransparency`
- `PerspectiveComparison`

### Acceptance Criteria

- Route renders.
- Story content comes from `packages/content-seed`.
- Components are typed using `packages/content-model`.
- Story content is not hard-coded inside components.

---

## Phase 4 — Staged Reading Flow

### Goal

Make the story experience feel like Clear, not a normal article page.

### Flow

```txt
StoryOverview
→ ContextPath
→ Optional ContextCheck
→ ReadinessScreen
→ ArticleReader
→ PerspectiveComparison
→ SourceTransparency
→ SynthesisInteraction
```

### Product Rules

- Do not call the context check a quiz in the UI.
- Do not show a numeric score as the main result.
- Do not block reading.
- Show “Ready to read” and “Worth reviewing.”
- Make the experience feel helpful, not academic.

### Acceptance Criteria

- User can move through staged flow.
- User can skip context check.
- Context check result recommends concepts.
- Article appears after context path completion or skip.
- UX does not feel like a test.

---

## Phase 5 — Inline Definitions

### Goal

Add manually curated clickable definitions inside the article.

### Model

```ts
type AnnotatedTextSegment = {
  text: string;
  glossaryTermId?: string;
  conceptId?: string;
  actorId?: string;
  sourceId?: string;
  claimId?: string;
};
```

### Behavior

When a segment has `glossaryTermId`:

- render subtle highlighted text
- open a popover, bottom sheet, or side panel
- show short definition
- show “why it matters here” if available
- optionally link to related concept

### Non-Goals

- Do not auto-detect terms.
- Do not generate definitions.
- Do not highlight every difficult word.
- Do not create a global glossary page yet.

### Acceptance Criteria

- Glossary terms render from seed data.
- Highlighted terms are readable and subtle.
- Article remains article-like, not textbook-like.

---

## Phase 6 — Actors, Timeline, Perspectives, and Sources

### Goal

Implement the supporting modules that make the story concrete and transparent.

### Components

- `ActorCard`
- `ActorGrid`
- `Timeline`
- `PerspectiveCard`
- `PerspectiveComparison`
- `CounterargumentPanel`
- `SourceCard`
- `SourceTransparency`
- `ClaimLabel`

### Acceptance Criteria

- User can understand who is involved.
- User can understand the timeline.
- User can compare serious perspectives.
- User can trace major claims to sources.

---

## Phase 7 — Article Pipeline Skeleton

### Goal

Create a local, deterministic pipeline that matches the future ingestion architecture.

### Package

```txt
packages/article-pipeline/
```

### Functions

- `normalizeSourceDocument()`
- `extractCandidateClaims()`
- `mapConceptRequirements()`
- `generateStoryDraft()`
- `validateStoryDraft()`

### Rules

Use local fixture data only.

Do not:

- fetch from internet
- call AI APIs
- store in database
- build production ingestion

### Validation Rules

- Every factual claim has at least one source.
- Every source has a type.
- Every source has `whyIncluded`.
- Impact predictions are labeled differently from facts.
- Perspectives include tradeoffs and counterarguments.
- Context check questions map to concept IDs.
- Glossary terms are manually defined.

---

## Recommended First Codex Command

```txt
/plan

Read AGENTS.md, PLAN.md, and docs/.

Create a detailed implementation plan for Phase 1 only.

Do not code yet.

Return:
- proposed file changes
- exact TypeScript types to add
- risks
- acceptance criteria
- verification commands
```
