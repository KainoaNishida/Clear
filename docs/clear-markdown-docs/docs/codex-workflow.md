# Codex Workflow for Clear

## Purpose

This document explains how to use Codex to build Clear predictably.

The main goal is to prevent Codex from overbuilding or drifting away from the product thesis.

---

## Core Rule

Do not ask Codex:

```txt
Build my project.
```

Ask Codex:

```txt
Read AGENTS.md, PLAN.md, and docs/content-model.md.
Implement Phase 1 only.
Do not add anything outside scope.
Run typecheck and report changed files.
```

---

## Three-Layer Instruction System

Use three layers:

```txt
1. Persistent repo instructions → AGENTS.md
2. Stable project docs → docs/*.md
3. Small scoped tasks → one Codex request at a time
```

---

## When to Use Planning Mode

Use `/plan` for:

- architecture work
- multi-file changes
- unclear tasks
- new packages
- new routes
- refactors
- pipeline work
- anything that may take more than one implementation step

Do not let Codex code immediately if the plan is wrong.

---

## First Codex Command

```txt
/plan

Read AGENTS.md, PLAN.md, and the docs/ folder.

Create a detailed implementation plan for Phase 1 only.

The goal is to create packages/content-model with TypeScript types for the Clear content model.

Do not code yet.

Return:
- proposed file tree
- exact types to add
- implementation steps
- risks
- acceptance criteria
- verification commands
```

---

## Review Checklist Before Coding

Check:

- Does the plan follow AGENTS.md?
- Does it avoid database/auth/AI/live ingestion?
- Does it create reusable types?
- Does it avoid putting content in UI components?
- Does it follow the content model?
- Does it include verification commands?
- Does it clearly say what is out of scope?

---

## Standard Task Template

```txt
Task:
<one sentence>

Read first:
- AGENTS.md
- PLAN.md
- docs/<relevant-doc>.md

Scope:
- <what to build>

Non-goals:
- <what not to build>

Product constraints:
- <Clear-specific rules>

Technical constraints:
- <stack / files / no database / no API calls>

Acceptance criteria:
- <observable completion criteria>

Verification:
- <commands to run>

Final response:
- Summarize files changed
- Summarize verification results
- Mention anything skipped or incomplete
```

---

## Phase 1 Prompt

```txt
Implement Phase 1 from PLAN.md only.

Read first:
- AGENTS.md
- docs/content-model.md
- docs/data-contract.md

Scope:
- Create packages/content-model.
- Define TypeScript types for all Clear content objects.

Non-goals:
- Do not build UI.
- Do not add database models.
- Do not add API routes.
- Do not add live ingestion.
- Do not call AI APIs.

Acceptance criteria:
- Types are exported from packages/content-model.
- The types support the Louisiana v. Callais vertical slice.
- TypeScript passes.
```

---

## Phase 2 Prompt

```txt
Implement Phase 2 from PLAN.md only.

Read first:
- AGENTS.md
- docs/content-model.md
- docs/data-contract.md
- docs/vertical-slice.md

Scope:
- Create packages/content-seed.
- Add one hard-coded Louisiana v. Callais story object.
- The object must conform to the Story type from packages/content-model.

Non-goals:
- Do not fetch external data.
- Do not build UI.
- Do not add database.
- Do not add AI generation.
- Do not add automatic glossary detection.
```

---

## Phase 3 Prompt

```txt
Implement Phase 3 from PLAN.md only.

Read first:
- AGENTS.md
- docs/component-spec.md
- docs/vertical-slice.md

Scope:
- Create apps/web if needed.
- Build a Next.js route at /story/louisiana-v-callais.
- Render the hard-coded story from packages/content-seed.
- Create simple components:
  - StoryOverview
  - ContextPath
  - ArticleReader
  - SourceTransparency
  - PerspectiveComparison

Non-goals:
- Do not implement complex interactivity yet.
- Do not add auth.
- Do not add database.
- Do not add API routes.
- Do not add live ingestion.
```

---

## Phase 4 Prompt

```txt
Implement Phase 4 from PLAN.md only.

Scope:
Create a staged Clear reading flow:

1. StoryOverview
2. ContextPath
3. Optional ContextCheck
4. ReadinessScreen
5. ArticleReader
6. PerspectiveComparison
7. SynthesisInteraction

Use local React state only.

Product constraints:
- Do not call the context check a quiz.
- Do not show a numeric score as the primary result.
- Show "Ready to read" and "Worth reviewing" instead.
- Allow users to continue even if they miss questions.
- The experience should feel like assistance, not school.
```

---

## Review Prompt

```txt
/review

Review the current working tree against:
- AGENTS.md
- PLAN.md
- docs/content-model.md
- docs/component-spec.md

Focus on:
- type correctness
- product alignment
- overbuilding
- missing constraints
- whether this phase accidentally implemented future features

Do not edit files yet.
Return findings only.
```

---

## Correction Prompt

```txt
Stop. This exceeds the task scope.

Revert or remove:
- <list features>

The current phase is:
<phase name>

Re-read:
- AGENTS.md
- PLAN.md
- docs/<relevant-doc>.md

Implement only the originally requested scope.
Do not add anything outside the phase.
```

---

## Common Failure Modes

### Codex builds too much

Correction:

> Remove all auth, database, and API work. Phase 1 is content-model types only.

### Codex creates a plain article blob

Correction:

> Refactor to structured StorySection and AnnotatedTextSegment objects. Clear stories are not markdown blobs.

### Codex calls the context check a quiz

Correction:

> Rename UI copy from “quiz” to “context check” or “check your context.” Do not show score-first results.

### Codex adds reliability scores

Correction:

> Remove reliability score. Replace with source type, claims supported, why included, and limitations.

### Codex infers ideology

Correction:

> Remove ideology inference. Track concept/interactions only. Do not infer political identity from one interaction.

---

## Commit Strategy

Use small commits:

```txt
docs: add Clear project planning docs
model: add content model types
seed: add Louisiana v Callais story data
web: scaffold story route
ux: add staged reading flow
article: add inline definitions
story: add actors timeline sources perspectives
pipeline: add local validation skeleton
```
