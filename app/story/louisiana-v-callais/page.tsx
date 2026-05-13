import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { StoryIntro } from "@/components/StoryIntro";
import { StoryProgress } from "@/components/StoryProgress";
import { Tag } from "@/components/Tag";
import { featuredStory, storySections } from "@/lib/placeholder-story";

export default function LouisianaVCallaisPage() {
  return (
    <AppShell>
      <main className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-6 sm:px-8 lg:grid-cols-[220px_1fr] lg:gap-10 lg:py-10">
        <aside className="lg:sticky lg:top-6 lg:h-fit">
          <StoryProgress sections={storySections} />
        </aside>

        <article className="min-w-0 space-y-5">
          <StoryIntro story={featuredStory} />

          <SectionCard
            id="context"
            eyebrow="Context you may need"
            title="The case sits at the meeting point of redistricting, race, and voting power."
          >
            <div className="space-y-4 text-base leading-7 text-ink/75">
              <p>
                Louisiana has six congressional districts. The dispute asks how
                the state should account for Black voters when drawing those
                districts, and how courts should weigh the Voting Rights Act
                against constitutional limits on race-conscious mapmaking.
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag>Redistricting</Tag>
                <Tag>Voting Rights Act</Tag>
                <Tag>Supreme Court</Tag>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            id="check"
            eyebrow="Optional context check"
            title="A quick pause before the legal argument."
          >
            <details className="group rounded-lg border border-line bg-paper-soft p-4">
              <summary className="cursor-pointer list-none text-sm font-semibold text-ink">
                What should I understand first?
              </summary>
              <p className="mt-3 text-sm leading-6 text-ink/70">
                The central tension is not simply which party benefits. It is
                whether Louisiana must draw a second district where Black voters
                can elect preferred candidates, and whether doing so relies too
                heavily on race.
              </p>
            </details>
          </SectionCard>

          <SectionCard
            id="concept"
            eyebrow="Concept deep dive"
            title="What does vote dilution mean?"
          >
            <p className="text-base leading-7 text-ink/75">
              Vote dilution is the idea that a district map can weaken a
              group&apos;s political power even when every person still has one
              vote. In redistricting cases, courts often ask whether voters who
              share a protected characteristic have been split apart or packed
              together in a way that limits their ability to elect candidates.
            </p>
          </SectionCard>

          <SectionCard
            id="breakdown"
            eyebrow="Full story breakdown"
            title="The short version of what happened."
          >
            <div className="space-y-4 text-base leading-7 text-ink/75">
              <p>
                After the 2020 census, Louisiana adopted a congressional map
                with one majority-Black district. Challengers argued the Voting
                Rights Act required a second such district. The state later
                drew a replacement map, but another group challenged that map as
                an unconstitutional racial gerrymander.
              </p>
              <p>
                That left the Supreme Court with a hard question: how should
                states comply with the Voting Rights Act without making race the
                overriding basis for district lines?
              </p>
            </div>
          </SectionCard>

          <SectionCard
            id="definitions"
            eyebrow="Inline clickable definitions"
            title="Terms worth keeping close."
          >
            <div className="space-y-3">
              {featuredStory.definitions.map((definition) => (
                <details
                  className="rounded-lg border border-line bg-paper-soft p-4"
                  key={definition.term}
                >
                  <summary className="cursor-pointer list-none font-semibold text-ink">
                    {definition.term}
                  </summary>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {definition.description}
                  </p>
                </details>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="actors"
            eyebrow="Actors and institutions"
            title="Who is involved?"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {featuredStory.actors.map((actor) => (
                <div className="rounded-lg border border-line bg-paper-soft p-4" key={actor.name}>
                  <h3 className="font-semibold text-ink">{actor.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {actor.role}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="timeline" eyebrow="Timeline" title="How the dispute moved.">
            <ol className="space-y-4">
              {featuredStory.timeline.map((item) => (
                <li className="grid gap-1 border-l border-line pl-4" key={item.date}>
                  <span className="text-sm font-semibold text-clay">{item.date}</span>
                  <span className="text-base leading-7 text-ink/75">{item.event}</span>
                </li>
              ))}
            </ol>
          </SectionCard>

          <SectionCard
            id="perspectives"
            eyebrow="Perspective comparison"
            title="The disagreement is structured around competing legal duties."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {featuredStory.perspectives.map((perspective) => (
                <div className="rounded-lg border border-line bg-paper-soft p-4" key={perspective.label}>
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-quiet-blue">
                    {perspective.label}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-ink">
                    {perspective.claim}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink/70">
                    {perspective.reasoning}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="sources"
            eyebrow="Source transparency"
            title="Where this placeholder summary points."
          >
            <div className="space-y-3">
              {featuredStory.sources.map((source) => (
                <div className="rounded-lg border border-line bg-paper-soft p-4" key={source.title}>
                  <h3 className="font-semibold text-ink">{source.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">
                    {source.note}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="synthesis"
            eyebrow="Lightweight synthesis"
            title="What to carry forward."
          >
            <div className="space-y-4">
              <p className="text-base leading-7 text-ink/75">
                This case is about how a state navigates two obligations that
                can pull against each other: preventing minority vote dilution
                and avoiding district lines driven too heavily by race.
              </p>
              <PrimaryButton href="/">Return home</PrimaryButton>
            </div>
          </SectionCard>
        </article>
      </main>
    </AppShell>
  );
}
