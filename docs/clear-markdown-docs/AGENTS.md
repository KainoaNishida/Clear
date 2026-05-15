# AGENTS.md

## Project

This repository contains **Clear**, a contextual news-reading platform.

Clear does not render normal news articles as plain text. It renders structured civic understanding experiences: story overview, context path, article sections, inline definitions, actors, timeline, claim-source links, perspectives, counterarguments, and lightweight synthesis.

The first MVP is a hard-coded vertical slice for **Louisiana v. Callais**.

---

## Product Principles

1. **Context before opinion**
   Users should understand the background before being pushed to form a view.

2. **Learning should feel useful, not academic**
   Avoid grades, “failed” states, required essays, and textbook-like UI. Prefer “Context you may need,” “Ready to read,” and “Worth reviewing.”

3. **Progressive depth**
   Let casual users get the point quickly and curious users go deeper.

4. **Named actors matter**
   Show courts, laws, legislatures, affected communities, advocacy groups, parties, and institutions.

5. **Source transparency over source scoring**
   Do not use reliability percentages. Show source type, publisher, claims supported, why included, and limitations.

6. **Structured disagreement over shallow both-sides framing**
   Perspectives should include main claim, underlying value, supporting argument, tradeoff, and strongest counterargument.

7. **Lightweight synthesis over forced reflection**
   Use tap-based synthesis first. Optional text is allowed, but the core flow should work without writing.

8. **Personalization should support understanding**
   Do not infer ideology from a single click. Track concept needs and interaction patterns conservatively.

---

## Current MVP

The MVP should include:

- Story overview
- Context path
- Optional context check
- Readiness screen
- Article reader
- Inline clickable definitions
- Actor cards
- Timeline
- Source transparency cards
- Claim labels
- Perspective comparison
- Counterarguments
- Lightweight synthesis

---

## Current Non-Goals

Do not add these unless explicitly requested:

- authentication
- database
- live news ingestion
- OpenAI API calls
- AI-generated article publishing
- automatic glossary detection
- ideology inference
- source reliability scores
- social feeds
- comments
- debate rooms
- public profiles
- complex recommendation systems
- broad concept graph beyond the first story

---

## Technical Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui where useful

Suggested repo shape:

```txt
clear/
  AGENTS.md
  README.md
  PLAN.md
  docs/
  apps/web/
  packages/content-model/
  packages/content-seed/
  packages/article-pipeline/
```

---

## Code Conventions

- Use TypeScript.
- Keep content data separate from UI components.
- Keep reusable content types in `packages/content-model`.
- Keep hard-coded story data in `packages/content-seed`.
- Keep future ingestion/generation logic in `packages/article-pipeline`.
- Avoid one large page file.
- Avoid loosely typed objects.
- Avoid a single markdown article blob.
- Prefer small explicit components.

---

## UI Rules

The story experience should be staged:

```txt
StoryOverview
→ ContextPath
→ Optional ContextCheck
→ ReadinessScreen
→ ArticleReader
→ ActorCards
→ Timeline
→ PerspectiveComparison
→ SourceTransparency
→ SynthesisInteraction
```

Context check rules:

- Do not call it a quiz in the UI.
- Do not show a numeric score as the primary result.
- Do not block the user from reading.
- Show recommendations, not failure states.
- Use “Ready to read” and “Worth reviewing.”

Inline definition rules:

- Manually curate highlighted terms.
- Do not highlight too many words.
- Use subtle styling.
- Definitions should not interrupt reading flow.

---

## Verification

When implementing a task, run available checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

If a command does not exist, say so. Do not claim it passed.

---

## Done Means

A task is done only when:

- The requested scope is implemented.
- The implementation matches `AGENTS.md`, `PLAN.md`, and relevant docs.
- TypeScript passes if configured.
- Lint passes if configured.
- Tests pass if configured.
- Final response lists changed files and verification results.
- Final response explicitly mentions anything skipped or incomplete.
