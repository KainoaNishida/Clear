import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { listReviewQueue } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

type ReviewPageProps = {
  searchParams: Promise<{ token?: string }>;
};

export default async function ReviewPage({ searchParams }: ReviewPageProps) {
  const { token } = await searchParams;

  if (!isReviewTokenValid(token)) {
    return (
      <AppShell>
        <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-clay">
            Internal review
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-ink">
            Review access is protected.
          </h1>
          <p className="mt-4 text-base leading-7 text-ink/70">
            Add a valid review token to open the ingestion queue. This keeps
            draft AI output away from the public reader until an editor approves
            it.
          </p>
        </main>
      </AppShell>
    );
  }

  const queue = await listReviewQueue();

  return (
    <AppShell>
      <main className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-moss">
            Internal review
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Ingestion review queue
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-ink/70">
            Automated ingestion can collect and structure civic/legal stories,
            but publication stays human-reviewed. Drafts move from candidate to
            approved only after an editor checks the sources and context.
          </p>

          <div className="mt-8 grid gap-4">
            {queue.map((item) => (
              <article
                className="rounded-lg border border-line bg-paper-soft p-5"
                key={item.id}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                      {item.status}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl leading-tight text-ink">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-ink/70">
                      {item.priorityReason}
                    </p>
                  </div>
                  <Link
                    className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-moss hover:text-moss"
                    href={`/review/${item.id}?token=${encodeURIComponent(token ?? "")}`}
                  >
                    Review draft
                  </Link>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.topicTags.map((tag) => (
                    <span
                      className="rounded-full border border-line bg-paper px-3 py-1 text-xs text-ink/70"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-5">
          <section className="rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
              Manual intake
            </p>
            <h2 className="mt-2 text-lg font-semibold leading-6 text-ink">
              Paste a civic/legal URL
            </h2>
            <form
              action="/api/review/manual-intake"
              className="mt-4 space-y-3"
              method="post"
            >
              <input name="token" type="hidden" value={token} />
              <label className="block text-sm font-medium text-ink" htmlFor="url">
                URL
              </label>
              <input
                className="min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink"
                id="url"
                name="url"
                placeholder="https://example.com/story"
                required
                type="url"
              />
              <label
                className="block text-sm font-medium text-ink"
                htmlFor="publisher"
              >
                Publisher
              </label>
              <input
                className="min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink"
                id="publisher"
                name="publisher"
                placeholder="Optional"
              />
              <button className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss">
                Create draft
              </button>
            </form>
          </section>

          <section className="rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
              Editor onboarding
            </p>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-ink/70">
              <li>1. Confirm the source is civic/legal and public-interest.</li>
              <li>2. Check primary sources before trusting generated context.</li>
              <li>3. Verify every major claim appears in the evidence map.</li>
              <li>4. Approve only when the draft reads like Clear, not a lesson.</li>
            </ol>
          </section>
        </aside>
      </main>
    </AppShell>
  );
}

function isReviewTokenValid(token: string | undefined): boolean {
  const expected = process.env.REVIEW_ACCESS_TOKEN;

  return Boolean(expected && token === expected);
}

