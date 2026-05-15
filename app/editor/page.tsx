import Link from "next/link";
import { redirect } from "next/navigation";

import {
  intakeSourceAction,
  publishSeedStoryAction,
  validateSeedDraftAction
} from "./actions";
import { AppShell } from "@/components/AppShell";
import { validateStory } from "@/src/article-pipeline";
import {
  louisianaCallaisConcepts,
  louisianaCallaisStory
} from "@/src/content-seed";
import { isEditorAuthenticated } from "@/src/server/auth/editorAuth";

export const dynamic = "force-dynamic";

export default async function EditorPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | undefined>>;
}) {
  if (!(await isEditorAuthenticated())) {
    redirect("/editor/login");
  }

  const params = searchParams ? await searchParams : {};
  const validationIssues = validateStory({
    story: louisianaCallaisStory,
    concepts: louisianaCallaisConcepts
  });
  const errors = validationIssues.filter(
    (issue) => issue.severity === "error"
  );
  const warnings = validationIssues.filter(
    (issue) => issue.severity === "warning"
  );

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-5 py-8 sm:px-8">
        <section className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                Internal CMS
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-tight text-ink">
                Clear editorial workbench
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/65">
                Intake sources, review AI-assisted drafts, inspect validation
                issues, preview stories, and require human approval before
                publishing.
              </p>
            </div>
            <Link
              className="min-h-11 rounded-lg border border-line bg-paper px-5 py-3 text-center text-sm font-semibold text-ink transition hover:border-moss"
              href="/story/louisiana-v-callais"
            >
              Preview reader
            </Link>
          </div>
          {params?.intake === "queued" ? (
            <p className="mt-5 rounded-lg bg-moss/10 p-3 text-sm font-semibold text-ink">
              Source intake queued. The deterministic pipeline produced a draft
              shell for review.
            </p>
          ) : null}
          {params?.publish ? (
            <p className="mt-5 rounded-lg bg-oat/70 p-3 text-sm font-semibold text-ink">
              Publishing is gated until a database-backed editor action writes a
              reviewed story version.
            </p>
          ) : null}
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-lg border border-line bg-paper-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
              Source intake
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink">
              Add source material
            </h2>
            <form action={intakeSourceAction} className="mt-5 grid gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-ink">Title</span>
                <input
                  className="mt-2 min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                  name="title"
                  required
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-ink">
                    Publisher
                  </span>
                  <input
                    className="mt-2 min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                    name="publisher"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-ink">URL</span>
                  <input
                    className="mt-2 min-h-11 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                    name="url"
                    type="url"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-ink">
                  Pasted text or excerpt
                </span>
                <textarea
                  className="mt-2 min-h-32 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm leading-6 text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                  name="pastedText"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-ink">
                  Editor notes
                </span>
                <textarea
                  className="mt-2 min-h-20 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm leading-6 text-ink outline-none focus:border-moss focus:ring-2 focus:ring-moss/20"
                  name="editorNotes"
                />
              </label>
              <button
                className="min-h-11 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss"
                type="submit"
              >
                Queue intake
              </button>
            </form>
          </section>

          <aside className="space-y-4">
            <section className="rounded-lg border border-line bg-paper-soft p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                Validation
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">
                Story checks
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-paper p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                    Errors
                  </p>
                  <p className="mt-1 font-serif text-3xl text-ink">
                    {errors.length}
                  </p>
                </div>
                <div className="rounded-lg bg-paper p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-moss">
                    Warnings
                  </p>
                  <p className="mt-1 font-serif text-3xl text-ink">
                    {warnings.length}
                  </p>
                </div>
              </div>
              <form action={validateSeedDraftAction} className="mt-4">
                <button
                  className="min-h-11 w-full rounded-lg border border-line bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss"
                  type="submit"
                >
                  Run validation
                </button>
              </form>
            </section>

            <section className="rounded-lg border border-line bg-paper-soft p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                Publishing gate
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink">
                Human approval
              </h2>
              <p className="mt-3 text-sm leading-6 text-ink/65">
                AI and deterministic checks can prepare a story, but an editor
                must approve every published version.
              </p>
              <form action={publishSeedStoryAction} className="mt-4">
                <button
                  className="min-h-11 w-full rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss"
                  type="submit"
                >
                  Mark ready to publish
                </button>
              </form>
            </section>
          </aside>
        </div>

        <section className="rounded-lg border border-line bg-paper-soft p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
            Draft review
          </p>
          <h2 className="mt-2 font-serif text-3xl text-ink">
            {louisianaCallaisStory.title}
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <Metric label="Sources" value={louisianaCallaisStory.sources.length} />
            <Metric label="Claims" value={louisianaCallaisStory.claims.length} />
            <Metric
              label="Concepts"
              value={louisianaCallaisStory.requiredConcepts.length}
            />
          </div>
          {validationIssues.length > 0 ? (
            <ul className="mt-5 space-y-3">
              {validationIssues.slice(0, 6).map((issue) => (
                <li
                  className="rounded-lg border border-line bg-paper p-3 text-sm leading-6 text-ink/70"
                  key={issue.id}
                >
                  <span className="font-semibold text-ink">
                    {issue.severity}:
                  </span>{" "}
                  {issue.message}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 rounded-lg bg-moss/10 p-3 text-sm font-semibold text-ink">
              No validation issues found for the current seed story.
            </p>
          )}
        </section>
      </main>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-paper p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">
        {label}
      </p>
      <p className="mt-1 font-serif text-3xl text-ink">{value}</p>
    </div>
  );
}
