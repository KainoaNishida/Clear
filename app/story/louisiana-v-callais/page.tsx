import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StoryProgress } from "@/components/StoryProgress";
import { featuredStory, storySections } from "@/lib/story";

export const metadata: Metadata = {
  title: featuredStory.title,
  description: featuredStory.summary,
  openGraph: {
    title: `${featuredStory.title} | Clear`,
    description: featuredStory.summary,
    type: "article"
  }
};

export default function LouisianaVCallaisPage() {
  const feedbackUrl = process.env.NEXT_PUBLIC_FEEDBACK_URL;

  return (
    <AppShell>
      <main className="bg-paper">
        <section className="border-b border-ink bg-ink text-paper-soft">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:py-14">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                {featuredStory.tags.map((tag) => (
                  <span
                    className="inline-flex items-center rounded-full border border-paper-soft/20 bg-paper-soft/10 px-3 py-1 text-xs font-medium text-paper-soft/80"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-oat">
                Article companion
              </p>
              <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-[0.98] text-paper-soft sm:text-6xl lg:text-7xl">
                {featuredStory.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-paper-soft/80 sm:text-xl sm:leading-9">
                {featuredStory.summary}
              </p>
            </div>

            <aside
              aria-label="Story status"
              className="grid min-w-0 content-end gap-4 border-t border-paper-soft/20 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper-soft/60">
                  Status
                </p>
                <p className="mt-2 text-base font-semibold text-paper-soft">
                  {featuredStory.status}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper-soft/60">
                  Copy reviewed
                </p>
                <p className="mt-2 text-base font-semibold text-paper-soft">
                  Reviewed {featuredStory.lastReviewedAt}
                </p>
              </div>
              <p className="border-t border-paper-soft/20 pt-4 text-sm leading-6 text-paper-soft/70">
                {featuredStory.whyItMatters}
              </p>
            </aside>
          </div>
        </section>

        <div className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <StoryProgress sections={storySections} />
          </div>
        </div>

        <article className="min-w-0">
          <section
            className="scroll-mt-24 border-b border-line bg-paper-soft"
            id="context"
          >
            <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                  Before the article
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                  Start with the legal tension, not the court fight.
                </h2>
              </div>
              <div className="mt-7 grid gap-5 lg:grid-cols-3">
                {featuredStory.contextBrief.map((item) => (
                  <div
                    className="border-t border-line pt-4"
                    key={item.label}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                      {item.label}
                    </p>
                    <h3 className="mt-3 text-lg font-semibold leading-6 text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink/70">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            className="scroll-mt-24 border-b border-line bg-paper"
            id="decision"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                  {featuredStory.decisionBrief.kicker}
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
                  {featuredStory.decisionBrief.title}
                </h2>
                <p className="mt-5 text-base leading-7 text-ink/70 sm:text-lg sm:leading-8">
                  {featuredStory.decisionBrief.summary}
                </p>
              </div>

              <div className="grid content-start gap-4">
                {featuredStory.decisionBrief.points.map((point) => (
                  <div
                    className="rounded-lg border border-line bg-paper-soft p-4"
                    key={point.label}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                      {point.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-ink/70">
                      {point.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mx-auto grid w-full max-w-6xl gap-9 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,680px)_280px] lg:items-start lg:gap-14">
            <div className="min-w-0">
              {featuredStory.articleSections.map((section, index) => (
                <section
                  className="scroll-mt-24 border-b border-line py-9 first:pt-0 last:border-b-0"
                  id={section.id}
                  key={section.id}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                    {section.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                    {section.title}
                  </h2>
                  <div className="mt-5 space-y-5 text-lg leading-8 text-ink/80">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.helperNote ? (
                    <aside className="mt-7 rounded-lg border border-line bg-paper-soft p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                        {section.helperNote.label}
                      </p>
                      <h3 className="mt-2 text-base font-semibold text-ink">
                        {section.helperNote.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-ink/70">
                        {section.helperNote.body}
                      </p>
                    </aside>
                  ) : null}
                  {index === 0 ? (
                    <p className="mt-7 max-w-xl border-l-2 border-moss pl-4 text-sm leading-6 text-ink/65">
                      The rest of this page keeps context close without turning
                      the article into a civics lesson.
                    </p>
                  ) : null}
                </section>
              ))}

              <section
                className="scroll-mt-24 border-b border-line py-9"
                id="perspectives"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                  Structured disagreement
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                  The disagreement is about what equality requires in mapmaking.
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {featuredStory.perspectives.map((perspective) => (
                    <div
                      className="rounded-lg border border-line bg-paper-soft p-4"
                      key={perspective.label}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-quiet-blue">
                        {perspective.label}
                      </p>
                      <h3 className="mt-3 text-lg font-semibold leading-6 text-ink">
                        {perspective.claim}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-ink/70">
                        {perspective.reasoning}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="min-w-0 space-y-6 lg:sticky lg:top-24">
              <section
                className="scroll-mt-24 rounded-lg border border-line bg-paper-soft p-4"
                id="definitions"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                  Companion notes
                </p>
                <h2 className="mt-2 text-lg font-semibold leading-6 text-ink">
                  Terms worth keeping close.
                </h2>
                <div className="mt-4 space-y-2">
                  {featuredStory.definitions.map((definition) => (
                    <details
                      className="group rounded-lg border border-line bg-paper p-3"
                      key={definition.term}
                    >
                      <summary className="cursor-pointer list-none text-sm font-semibold text-ink">
                        {definition.term}
                      </summary>
                      <p className="mt-2 text-sm leading-6 text-ink/70">
                        {definition.description}
                      </p>
                    </details>
                  ))}
                </div>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                    Key actors
                  </p>
                  <div className="mt-3 space-y-3">
                    {featuredStory.actors.map((actor) => (
                      <div key={actor.name}>
                        <h3 className="text-sm font-semibold leading-5 text-ink">
                          {actor.name}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-ink/70">
                          {actor.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section
                className="scroll-mt-24 rounded-lg border border-line bg-paper-soft p-4"
                id="timeline"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                  Timeline
                </p>
                <h2 className="mt-2 text-lg font-semibold leading-6 text-ink">
                  How the dispute moved.
                </h2>
                <ol className="mt-5 space-y-4">
                  {featuredStory.timeline.map((item) => (
                    <li
                      className="border-l border-line pl-4"
                      key={item.date}
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                        {item.date}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-ink/70">
                        {item.event}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </aside>
          </div>

          <section
            className="scroll-mt-24 border-y border-line bg-paper-soft"
            id="sources"
          >
            <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
              <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                    Source ledger
                  </p>
                  <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                    Where this summary is grounded.
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-ink/70">
                    Clear names the source of the legal record instead of
                    scoring or ranking it.
                  </p>
                </div>
                <div className="grid gap-3">
                  {featuredStory.sources.map((source) => (
                    <div
                      className="rounded-lg border border-line bg-paper p-4"
                      key={source.title}
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-semibold leading-6 text-ink">
                            {source.title}
                          </h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                            {source.publisher}
                          </p>
                        </div>
                        <a
                          className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-lg border border-line px-3 py-2 text-sm font-semibold text-ink transition hover:border-moss hover:text-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
                          href={source.url}
                          rel="noreferrer"
                          target="_blank"
                        >
                          Open source
                        </a>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-ink/70">
                        {source.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="scroll-mt-24 bg-paper" id="synthesis">
            <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                  Carry forward
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
                  The case is about a hard boundary in redistricting.
                </h2>
                <p className="mt-5 text-lg leading-8 text-ink/75">
                  Louisiana v. Callais asks how a state can prevent minority
                  vote dilution without making race the dominant driver of its
                  district lines. The decision moves that boundary and gives
                  future mapmakers less room to rely on Section 2 as a defense.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton href="/">Return home</PrimaryButton>
                  {feedbackUrl ? (
                    <a
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-paper-soft px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss hover:text-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
                      href={feedbackUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Share feedback
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
    </AppShell>
  );
}
