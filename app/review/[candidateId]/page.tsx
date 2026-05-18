import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { getCandidateDetail } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

type CandidatePageProps = {
  params: Promise<{ candidateId: string }>;
  searchParams: Promise<{ token?: string }>;
};

export default async function CandidatePage({
  params,
  searchParams
}: CandidatePageProps) {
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
        </main>
      </AppShell>
    );
  }

  const { candidateId } = await params;
  const candidate = await getCandidateDetail(candidateId);

  if (!candidate) {
    notFound();
  }

  return (
    <AppShell>
      <main className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0">
          <Link
            className="text-sm font-semibold text-moss underline-offset-4 hover:underline"
            href={`/review?token=${encodeURIComponent(token ?? "")}`}
          >
            Back to queue
          </Link>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-clay">
            {candidate.status}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
            {candidate.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-ink/70">
            {candidate.priorityReason}
          </p>

          <section className="mt-8 rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
              Draft preview
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink">
              {candidate.document.metadata.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/70">
              {candidate.document.readerFrame.summary}
            </p>
            <div className="mt-5 grid gap-3">
              {candidate.document.readerFrame.contextBrief.map((item) => (
                <div
                  className="rounded-lg border border-line bg-paper p-4"
                  key={item.label}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
              Evidence map
            </p>
            <div className="mt-4 grid gap-3">
              {Object.entries(candidate.document.evidenceMap).map(
                ([sectionId, sourceIds]) => (
                  <div
                    className="flex flex-col gap-1 border-t border-line pt-3 sm:flex-row sm:justify-between"
                    key={sectionId}
                  >
                    <span className="text-sm font-semibold text-ink">
                      {sectionId}
                    </span>
                    <span className="text-sm text-ink/70">
                      {sourceIds.join(", ")}
                    </span>
                  </div>
                )
              )}
            </div>
          </section>
        </section>

        <aside className="space-y-5">
          <section className="rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
              Review controls
            </p>
            <form
              action={`/api/review/candidates/${candidate.id}/decision`}
              className="mt-4 space-y-3"
              method="post"
            >
              <input name="token" type="hidden" value={token} />
              <label
                className="block text-sm font-medium text-ink"
                htmlFor="reviewNotes"
              >
                Review notes
              </label>
              <textarea
                className="min-h-28 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink"
                defaultValue={candidate.reviewNotes ?? ""}
                id="reviewNotes"
                name="reviewNotes"
              />
              <div className="grid gap-2">
                <button
                  className="inline-flex min-h-10 items-center justify-center rounded-lg bg-moss px-4 py-2 text-sm font-semibold text-paper-soft"
                  name="decision"
                  value="approved"
                >
                  Approve draft
                </button>
                <button
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink"
                  name="decision"
                  value="needs_review"
                >
                  Needs review
                </button>
                <button
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border border-line bg-paper px-4 py-2 text-sm font-semibold text-clay"
                  name="decision"
                  value="rejected"
                >
                  Reject draft
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
              Source ledger
            </p>
            <div className="mt-4 space-y-3">
              {candidate.sources.map((source) => (
                <div className="border-t border-line pt-3" key={source.id}>
                  <h2 className="text-sm font-semibold leading-5 text-ink">
                    {source.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                    {source.publisher} · {source.type}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {source.note}
                  </p>
                </div>
              ))}
            </div>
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

