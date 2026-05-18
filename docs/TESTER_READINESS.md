# Tester Readiness Checklist

Use this checklist before sharing the unlisted Vercel URL with testers.

- The story copy reflects the April 29, 2026 Supreme Court decision.
- The story page shows `Reviewed May 18, 2026`.
- The story page starts with context, then moves into the article narrative with
  companion notes and a source ledger.
- The home page includes the lightweight `How Clear works` onboarding section.
- The source section links to the Supreme Court opinion, Supreme Court docket,
  and Section 2 statutory reference.
- The review queue is protected by `REVIEW_ACCESS_TOKEN`.
- `DATABASE_URL`, `CRON_SECRET`, `OPENAI_API_KEY`, and `OPENAI_MODEL` are
  configured before real ingestion is enabled.
- `NEXT_PUBLIC_FEEDBACK_URL` is configured in Vercel and the feedback CTA opens
  the external form.
- `NEXT_PUBLIC_SITE_URL` is configured in Vercel for metadata and sitemap URLs.
- `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run test:e2e`
  pass locally or in CI.
- The live Vercel URL has been manually checked on desktop and mobile widths.
- The link is shared as an unlisted public prototype, not as a production news
  product.
