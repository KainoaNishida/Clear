# Build Contract

Clear is a contextual news-reading prototype. Its first vertical slice is
`Louisiana v. Callais`, updated around the Supreme Court's April 29, 2026
decision and reviewed for the prototype on May 18, 2026.

This document is implementation guidance for future Codex tasks. Treat it as
the product boundary for the prototype unless the user explicitly changes it.

## Prototype Scope

Build Clear as a hard-coded, user-testable prototype. It should feel complete
enough to click through the first story flow, but it does not need production
infrastructure or dynamic content systems.

The prototype must not include:

- Authentication or user accounts
- A database or persistence layer
- Live news ingestion
- AI-generated content
- Social features, comments, or sharing
- Ideology labels
- Source reliability scoring
- Automatic glossary detection

## Core Flow

Implement the first vertical slice around this path:

1. Home story card
2. Premium article header
3. Before-the-article context brief
4. Decision brief
5. Main article narrative
6. Quiet companion notes
7. Timeline
8. Structured disagreement
9. Source ledger
10. Lightweight synthesis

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
