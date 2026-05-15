# Clear

Clear is a contextual news-reading platform that helps politically curious people understand the civic, legal, historical, institutional, and evidentiary background behind major public-interest stories.

The first prototype is a hard-coded vertical slice for **Louisiana v. Callais**, a Supreme Court voting-rights and redistricting story.

---

## What Clear Is

Clear helps users understand:

- what happened
- why it matters
- what context is required
- who is involved
- what sources support the explanation
- what serious perspectives exist
- what the strongest counterarguments are
- what the user thinks or remains unsure about

Clear is not trying to tell users what to think. It gives them enough structure to think more clearly for themselves.

---

## What Clear Is Not

Clear is not:

- a normal news aggregator
- a fact-checking app
- a civics course
- a debate platform
- an ideology recommender
- a shallow “both sides” product
- a social feed

---

## First Vertical Slice

The first story is **Louisiana v. Callais**.

This story is useful because users need background on:

- Voting Rights Act
- Section 2
- redistricting
- majority-minority districts
- racial vote dilution
- racial gerrymandering
- Equal Protection Clause
- strict scrutiny
- Supreme Court review
- race-conscious legal remedies

---

## MVP User Flow

```txt
Story card
→ Story overview
→ Context path
→ Optional context check
→ Readiness screen
→ Article reader
→ Inline definitions
→ Actors and institutions
→ Timeline
→ Perspective comparison
→ Counterarguments
→ Source transparency
→ Lightweight synthesis
```

---

## Repository Structure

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

  packages/
    content-model/
    content-seed/
    article-pipeline/
```

---

## Suggested Tech Stack

Frontend:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

Packages:

- `packages/content-model`
- `packages/content-seed`
- `packages/article-pipeline`

Later:

- Postgres
- Prisma or Drizzle
- background job runner
- source ingestion workers
- AI-assisted draft generation with editorial validation

---

## Build Order

1. Content model
2. Seed data
3. Story renderer
4. Context-first UX
5. Inline definitions
6. Actor/source/perspective modules
7. Article pipeline skeleton
8. Database
9. Live ingestion
10. AI-assisted draft generation

Do not start with live ingestion. First prove that one structured Clear story can render well.

---

## Definition of Done for the First Prototype

The first prototype is done when a user can read Louisiana v. Callais in Clear and leave with a materially better understanding of:

- the basic facts
- the key civic/legal concepts
- the named actors and institutions
- the timeline
- the sources behind major claims
- the strongest serious perspectives
- the major tradeoffs
- at least one serious counterargument
- what they remain unsure about
