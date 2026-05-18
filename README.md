# Clear

Clear is a static, hard-coded user-testing prototype for contextual news
reading. The current vertical slice is an Article Companion for
`Louisiana v. Callais`, updated around the Supreme Court's April 29, 2026
decision and reviewed on May 18, 2026.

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

## Quality Checks

```bash
npm run lint
npm run typecheck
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
6. Share the generated Vercel URL as an unlisted public test link.

No auth, database, CMS, analytics, live ingestion, or in-app feedback storage
is part of this prototype round.
