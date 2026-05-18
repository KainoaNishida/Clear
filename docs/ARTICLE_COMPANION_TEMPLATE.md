# Article Companion Document v1

`ArticleCompanionDocument` is the contract between ingestion, review, storage,
and public rendering. Automated systems may draft this structure, but editors
must approve it before publication.

## Required Shape

- `metadata`: slug, title, status, review/publish dates, tags, and primary
  source article IDs.
- `readerFrame`: summary, why-it-matters copy, and context cards shown before
  the article.
- `coreBrief`: the generalized decision/brief module for the story's central
  civic or legal action.
- `articleSections`: narrative article sections with optional helper notes.
- `companionNotes`: definitions, actors, timeline, and structured disagreement.
- `sources`: transparent ledger of article, primary, background, and reference
  sources.
- `synthesis`: one lightweight carry-forward thought.
- `evidenceMap`: section IDs mapped to source IDs; generated claims must be
  traceable to listed sources.

## Editorial Rules

- Do not publish a document with missing source references.
- Do not invent sources, actors, dates, legal holdings, or quoted claims.
- Do not score source quality or assign ideology labels.
- Prefer context that helps a reader understand the story over academic detail.
- Keep disagreement structured by claim and reasoning, not by forced symmetry.

