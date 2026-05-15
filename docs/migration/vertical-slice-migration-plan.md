# Clear Vertical Slice Migration Plan

## Summary

Migrate the current root-level Next.js prototype from the older hard-coded vertical slice into the structured Clear architecture described in `docs/clear-markdown-docs/AGENTS.md` and `docs/clear-markdown-docs/PLAN.md`.

The migration keeps the first story as a hard-coded Louisiana v. Callais experience. It introduces reusable content types, moves story content into seed data, and refactors the UI into the staged Clear reading flow:

```txt
StoryOverview
-> ContextPath
-> Optional ContextCheck
-> ReadinessScreen
-> ArticleReader
-> ActorCards
-> Timeline
-> PerspectiveComparison
-> SourceTransparency
-> SynthesisInteraction
```

This plan does not include database work, live ingestion, authentication, AI generation, automatic glossary detection, source reliability scoring, or ideology inference.

## File Disposition

### Current Files To Keep

- `package.json`, `package-lock.json`: keep current Next.js scripts and dependencies as the migration baseline.
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`: keep and update only as needed for package imports and content scanning.
- `app/layout.tsx`, `app/globals.css`: keep the current app shell foundation and global styling.
- `app/page.tsx`: keep as the home entrypoint, then rewire to seed story data.
- `app/story/louisiana-v-callais/page.tsx`: keep the route path, then rewire to the new `StoryExperience`.
- `components/AppShell.tsx`, `PrimaryButton.tsx`, `Tag.tsx`, `EmptyState.tsx`: keep as reusable primitives.
- `components/InlineGlossaryText.tsx`, `ConceptDeepDiveModal.tsx`, `ActorCards.tsx`, `Timeline.tsx`, `PerspectiveComparison.tsx`, `CounterargumentExplorer.tsx`, `SourceTransparencyCards.tsx`, `LightweightSynthesis.tsx`: keep as UI starting points to adapt to the documented content contract.
- `src/utils/interactionTracking.ts`: keep as local interaction storage, then align event names with `UserInteractionSignal`.
- `docs/clear-markdown-docs/**`: keep as the migration source of truth.

### Current Files To Refactor

- `src/data/louisianaCallais.ts`: split into reusable typed seed content in `packages/content-seed` and remove local story-specific type definitions.
- `components/ArticleScreen.tsx`: refactor into the article stage of `StoryExperience`, using props from the seed story rather than direct imports.
- `components/StoryCard.tsx`: adapt to the documented `Story` fields such as `dek`, `topicTags`, `contextLevel`, `estimatedReadTimeMinutes`, and `requiredConcepts`.
- `components/StoryIntro.tsx`: refactor into `StoryOverview`.
- `components/ContextYouMayNeed.tsx`: refactor into `ContextPath`.
- `components/StoryBreakdown.tsx`: fold into `ArticleReader` or adapt to render `StorySection[]`.
- `components/StoryProgress.tsx`: adapt or retire after staged navigation is implemented.
- `components/SectionCard.tsx`: keep if useful, but reduce broad card wrapping where it makes the app feel like a stack of panels instead of a reading experience.
- `components/InteractionDebugPanel.tsx`: keep development-only, but update payloads to match the documented signal names.
- `docs/BUILD_CONTRACT.md`: replace or update later so it no longer conflicts with `docs/clear-markdown-docs`.

### Current Files To Delete Later

Delete only after replacement code is wired, verified, and no imports remain:

- `src/data/louisianaCallais.ts`, once `packages/content-seed` fully replaces it.
- `components/ArticleScreen.tsx`, if the final implementation uses `StoryExperience` plus `ArticleReader`.
- `components/StoryBreakdown.tsx`, if all breakdown content is represented by typed `StorySection[]`.
- `components/StoryProgress.tsx`, if staged navigation replaces anchor progress.
- `docs/BUILD_CONTRACT.md`, if its content is fully superseded by root-level docs copied or promoted from `docs/clear-markdown-docs`.

### New Files To Add

- `AGENTS.md`: promote the current project instructions from `docs/clear-markdown-docs/AGENTS.md`.
- `PLAN.md`: promote the current implementation plan from `docs/clear-markdown-docs/PLAN.md`.
- `README.md`: promote or adapt the Clear README from `docs/clear-markdown-docs/README.md`.
- `docs/product-thesis.md`, `docs/architecture.md`, `docs/content-model.md`, `docs/vertical-slice.md`, `docs/data-contract.md`, `docs/component-spec.md`, `docs/codex-workflow.md`, `docs/editorial-guidelines.md`: promote the active docs from `docs/clear-markdown-docs/docs/`.
- `packages/content-model/src/index.ts`: export the content model.
- `packages/content-model/src/story.ts`: `Story`, `StorySection`, `AnnotatedTextSegment`, story enums.
- `packages/content-model/src/concept.ts`: `Concept`, `ConceptRequirement`, `GlossaryTerm`.
- `packages/content-model/src/source.ts`: `Source`, `Claim`, source and claim enums.
- `packages/content-model/src/perspective.ts`: `Perspective`, `Counterargument`.
- `packages/content-model/src/interaction.ts`: `ContextCheck`, `SynthesisInteraction`, `UserInteractionSignal`.
- `packages/content-seed/src/louisianaCallais.ts`: typed hard-coded Louisiana v. Callais story.
- `packages/content-seed/src/index.ts`: seed exports.
- `components/story/StoryExperience.tsx`: staged flow controller.
- `components/story/StoryOverview.tsx`: story overview stage.
- `components/story/ContextPath.tsx`: required concepts stage.
- `components/story/ContextCheck.tsx`: optional context diagnostic.
- `components/story/ReadinessScreen.tsx`: context-to-article bridge.
- `components/story/ArticleReader.tsx`: typed story section renderer.
- `components/story/InlineDefinition.tsx`: accessible definition surface.
- `components/story/SourceTransparency.tsx`: source and claim-source renderer.
- `components/story/ClaimLabel.tsx`: claim type and evidence cue.

## Phase Order

### Phase 0: Promote Active Project Docs

Create root-level project docs from `docs/clear-markdown-docs` so future work has one obvious source of truth.

Acceptance criteria:

- Root `AGENTS.md`, `PLAN.md`, and `README.md` exist.
- Active docs exist directly under `docs/` with the same product rules and non-goals.
- `docs/BUILD_CONTRACT.md` is either updated to point to the new docs or clearly marked as superseded.
- No application behavior changes.

Verification commands:

```bash
npm run typecheck
npm run lint
```

Rollback strategy:

- Revert only the promoted documentation files.
- Leave application files untouched.

### Phase 1: Add `packages/content-model`

Create the reusable TypeScript content contract from `docs/data-contract.md`.

Acceptance criteria:

- `packages/content-model` exports all required types from `src/index.ts`.
- Types include `Story`, `StorySection`, `AnnotatedTextSegment`, `Concept`, `ConceptRequirement`, `GlossaryTerm`, `Actor`, `TimelineEvent`, `Source`, `Claim`, `Perspective`, `Counterargument`, `ContextCheck`, `SynthesisInteraction`, and `UserInteractionSignal`.
- The model supports structured article sections and manually curated inline definitions.
- No UI components import from the new package yet unless needed for type checking.

Verification commands:

```bash
npm run typecheck
npm run lint
```

Rollback strategy:

- Remove `packages/content-model`.
- Revert any TypeScript path or package configuration changes made only for this package.

### Phase 2: Add `packages/content-seed`

Convert the existing Louisiana v. Callais content into one typed seed story.

Acceptance criteria:

- `packages/content-seed` exports a `louisianaCallaisStory` object that satisfies `Story`.
- Story content is structured, not a single markdown/blob article.
- Major factual claims reference source IDs.
- Sources include type, publisher, claims supported, why included, and limitations when applicable.
- Perspectives include main claim, underlying value, supporting argument, tradeoff, and strongest counterargument.
- Context check questions map to concept IDs and recommend concepts without score-first framing.
- Glossary terms are manually curated.
- Existing useful copy from `src/data/louisianaCallais.ts` is preserved where it fits the new contract.

Verification commands:

```bash
npm run typecheck
npm run lint
```

Rollback strategy:

- Keep `src/data/louisianaCallais.ts` intact until the seed package is verified.
- If the seed conversion fails, revert only `packages/content-seed` and package import configuration.

### Phase 3: Rewire Existing Routes To Seed Data

Point the current app routes at `packages/content-seed` while preserving the existing route URLs.

Acceptance criteria:

- `/` renders the home story card using `louisianaCallaisStory`.
- `/story/louisiana-v-callais` renders from the seed story, not direct imports from `src/data/louisianaCallais.ts`.
- Components are typed from `packages/content-model`.
- No content is hard-coded inside route files.
- `src/data/louisianaCallais.ts` remains available only as a temporary migration fallback.

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

Rollback strategy:

- Restore route imports to `src/data/louisianaCallais.ts`.
- Keep the new packages in place if they pass typecheck; remove only if they block builds.

### Phase 4: Implement The Staged Story Flow

Introduce `StoryExperience` and the staged Clear reading sequence.

Acceptance criteria:

- Story route renders `StoryExperience` with the seed story.
- User can move through overview, context path, optional context check, readiness, article, and synthesis stages.
- User can skip the context check and continue to the article.
- Context check avoids quiz language, score-first results, and blocking states.
- Readiness screen uses "Ready to read" and "Worth reviewing" framing.
- Local state tracks reviewed concepts and context recommendations without ideology inference.

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

Rollback strategy:

- Keep the previous story route component available until the staged flow builds.
- If staged flow breaks, switch the route back to the previous reader while preserving completed component files for follow-up fixes.

### Phase 5: Refactor Article, Definitions, And Supporting Modules

Adapt the existing reader modules to the documented model and component spec.

Acceptance criteria:

- `ArticleReader` renders `StorySection[]` in order.
- `AnnotatedTextSegment` supports `glossaryTermId`, `conceptId`, `actorId`, `sourceId`, and `claimId`.
- Inline definitions are keyboard accessible, dismissible, subtle, and manually curated.
- Actor cards render documented actor fields.
- Timeline renders date/display date, title, description, and significance.
- Source transparency renders source cards plus claim-source relationships.
- Perspectives render tradeoffs and strongest counterarguments.
- Synthesis remains tap-based and does not require text input.

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

Rollback strategy:

- Refactor one module at a time and keep prior components until replacements render.
- If a module regresses, temporarily route that section to the old component with adapter data.

### Phase 6: Remove Old Vertical Slice Coupling

Clean up obsolete local data and components after the new flow is verified.

Acceptance criteria:

- No imports remain from `src/data/louisianaCallais.ts`.
- Story content lives in `packages/content-seed`.
- Story types live in `packages/content-model`.
- Obsolete components listed in "Current Files To Delete Later" are removed only if unused.
- `docs/BUILD_CONTRACT.md` no longer conflicts with the active docs.
- The app still has no database, live ingestion, auth, AI generation, automatic glossary detection, or ideology inference.

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

Rollback strategy:

- Delete old files only in a final cleanup commit after the app passes verification.
- If cleanup removes a still-needed import, restore that file from the previous commit and remove it in a later pass.

### Phase 7: Optional Repo Restructure To `apps/web`

Move the web app into `apps/web` only after the content model, seed package, and staged flow are stable.

Acceptance criteria:

- Existing routes still work from the moved app.
- Tailwind content paths include `apps/web` and shared component/package paths.
- TypeScript path aliases resolve from the new app location.
- Package scripts run against the moved app.
- No product behavior changes are bundled into this move.

Verification commands:

```bash
npm run typecheck
npm run lint
npm run build
```

Rollback strategy:

- Keep this phase separate from feature changes.
- If the move breaks resolution or build output, revert the restructure and leave the functional root app in place.

## Global Acceptance Criteria

- The app remains a hard-coded Louisiana v. Callais prototype.
- The content model prevents a single article blob and supports structured concepts, claims, sources, perspectives, counterarguments, glossary terms, context check, and synthesis.
- The UI feels like a contextual reading companion, not a quiz, civics course, dashboard, or debate product.
- Source transparency uses source type, publisher, claims supported, why included, and limitations; it does not use reliability percentages.
- Interaction tracking supports scaffolding and debugging only; it does not infer ideology.
- No phase introduces database, live ingestion, auth, AI generation, automatic glossary detection, or ideology inference.

## Full Migration Verification

Run after the final migration phase:

```bash
npm run typecheck
npm run lint
npm run build
```

There is currently no `npm test` script in `package.json`; do not report tests as passed unless a test script is added and run.
