# Build Contract

Clear is a contextual news-reading prototype. Its v2 foundation is a
civic/legal ingestion and review system that prepares Article Companion drafts
for human approval before publication. Its seeded vertical slice is
`Louisiana v. Callais`, updated around the Supreme Court's April 29, 2026
decision and reviewed for the prototype on May 18, 2026.

This document is implementation guidance for future Codex tasks. Treat it as
the product boundary for the prototype unless the user explicitly changes it.

## Prototype Scope

Build Clear as a user-testable prototype with a conservative ingestion
foundation. It should feel complete enough to click through the first story
flow and inspect the review queue, but ingestion output must remain draft-only
until a human approves it.

The prototype must not include:

- Public authentication or user accounts
- Unreviewed AI-generated public content
- Social features, comments, or sharing
- Ideology labels
- Source reliability scoring
- Automatic glossary detection

AI may assist internal draft creation, but unreviewed AI output must not appear
on public story pages.

## Core Flow

Implement the first vertical slice around this path:

1. Home story card
2. Public "How Clear works" onboarding
3. Premium article header
4. Before-the-article context brief
5. Decision brief
6. Main article narrative
7. Quiet companion notes
8. Timeline
9. Structured disagreement
10. Source ledger
11. Lightweight synthesis

The flow should support progressive depth: users can understand the story at a
high level before choosing to go deeper, without the page feeling like a lesson
plan or quiz.

## Product Principles

1. Context before opinion.
2. Learning should feel useful, not academic.
3. Progressive depth.
4. Named actors matter.
5. Source transparency over source scoring.
6. Structured disagreement over "both sides."
7. Lightweight synthesis over forced reflection.

## Implementation Guidance

- Prefer hard-coded story data and copy for the `Louisiana v. Callais` slice.
- Prefer database-backed `ArticleCompanionDocument` records for new stories,
  with a seed fallback when `DATABASE_URL` is not configured.
- Make the prototype navigable and testable without setup beyond running the app.
- Design for comprehension first: concise sections, clear hierarchy, and obvious
  continuation points.
- Use named people, institutions, legal concepts, and source references where
  they help the user understand the story.
- Provide companion notes and clickable definitions only for deliberately
  selected terms.
- Show source transparency by explaining where claims or context came from, not
  by ranking or scoring sources.
- Represent disagreement as structured perspectives with clear claims,
  reasoning, and stakes.
- End with a lightweight synthesis that helps users organize what they learned
  without requiring a quiz, reflection journal, or opinion selection.
- Ingestion should collect sources, build structured drafts, and route them to
  review. Publishing must be explicit and human-approved.
