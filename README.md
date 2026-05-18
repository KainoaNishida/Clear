# Clear

Clear is a contextual news-reading prototype moving toward a civic/legal
ingestion and review system. The public reader uses a consistent Article
Companion format; the v2 foundation adds a database-backed draft queue so
automated ingestion can prepare stories without publishing unreviewed AI copy.

The seeded vertical slice is an Article Companion for `Louisiana v. Callais`,
updated around the Supreme Court's April 29, 2026 decision and reviewed on
May 18, 2026.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` for local user-testing configuration.

`NEXT_PUBLIC_FEEDBACK_URL` controls the external feedback CTA. If it is unset,
the feedback CTA is hidden.

`NEXT_PUBLIC_SITE_URL` controls metadata and sitemap URLs. Set it to the
generated Vercel URL before sharing the deployed prototype.

`DATABASE_URL` connects the v2 ingestion/review tables. Without it, the app
falls back to the seeded Callais story and a demo review queue.

`CRON_SECRET` protects `GET /api/ingest/run`, the daily Vercel Cron endpoint.

`REVIEW_ACCESS_TOKEN` protects the internal review queue at `/review?token=...`.

`OPENAI_API_KEY` and `OPENAI_MODEL` enable AI-assisted Article Companion draft
generation. If they are unset, the adapter returns a marked fallback draft for
review instead of calling the API.

## V2 Ingestion

The ingestion foundation is intentionally conservative:

- scheduled ingestion creates draft candidates, not published stories;
- editors review sources, evidence maps, and draft copy before approval;
- source ledgers stay transparent without scoring or ideology labels;
- public pages only load documents from the published story layer.

Useful docs:

- `docs/ARTICLE_COMPANION_TEMPLATE.md`
- `docs/INGESTION_ONBOARDING.md`

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
```

Playwright smoke tests use a test feedback URL so the CTA can be verified
without wiring real form storage into the app.

## Deployment

Deploy through Vercel Git:

1. Import the GitHub repository into Vercel.
2. Keep the framework preset as Next.js.
3. Keep the build command as `npm run build`.
4. Set `NEXT_PUBLIC_FEEDBACK_URL` to the external tester feedback form.
5. Set `NEXT_PUBLIC_SITE_URL` to the generated production URL.
6. Set `DATABASE_URL`, `CRON_SECRET`, `REVIEW_ACCESS_TOKEN`, and OpenAI env
   vars before enabling real ingestion.
7. Run the Drizzle migration with `npm run db:migrate`.
8. Share the generated Vercel URL as an unlisted public test link.

No auto-publishing, comments, source scoring, ideology labels, analytics, or
in-app feedback storage is part of this prototype round.
