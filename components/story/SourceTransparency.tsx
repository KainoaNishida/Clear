"use client";

import { SectionCard } from "@/components/SectionCard";
import {
  formatMachineLabel,
  getClaimTypeClassName,
  getClaimTypeLabel,
  resolveById
} from "@/components/story/storyUtils";
import type { Claim, Source } from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type SourceTransparencyProps = {
  claims: Claim[];
  sources: Source[];
};

export function SourceTransparency({
  claims,
  sources
}: SourceTransparencyProps) {
  return (
    <SectionCard
      id="sources"
      eyebrow="Source transparency"
      title="Where this explanation is anchored."
    >
      <p className="mb-4 max-w-3xl text-sm leading-6 text-ink/65">
        Sources are grouped by what they do for the story, not scored as good or
        bad. Open a source to see the claims it supports and any limits.
      </p>
      <div className="grid gap-3 lg:grid-cols-2">
        {sources.map((source) => (
          <SourceCard
            claims={resolveById(claims, source.claimsSupported)}
            key={source.id}
            source={source}
          />
        ))}
      </div>
    </SectionCard>
  );
}

function SourceCard({ source, claims }: { source: Source; claims: Claim[] }) {
  return (
    <article className="rounded-lg border border-line bg-paper-soft p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-ink">{source.title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink/70">
            {source.publisher}
          </p>
          {source.datePublished ? (
            <p className="mt-1 text-xs font-medium text-ink/50">
              {source.datePublished}
            </p>
          ) : null}
        </div>
        <span className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink/70">
          {formatMachineLabel(source.sourceType)}
        </span>
      </div>
      {source.perspectiveOrRole ? (
        <p className="mt-3 rounded-lg bg-paper p-3 text-sm leading-6 text-ink/70">
          {source.perspectiveOrRole}
        </p>
      ) : null}
      <p className="mt-3 text-sm leading-6 text-ink/70">
        {source.whyIncluded}
      </p>
      {source.url ? (
        <a
          className="mt-3 inline-flex text-sm font-semibold text-quiet-blue transition hover:text-ink"
          href={source.url}
          rel="noreferrer"
          target="_blank"
        >
          Open source
        </a>
      ) : null}
      <details
        className="mt-3"
        onToggle={(event) => {
          if (event.currentTarget.open) {
            trackInteraction("opened_source", { sourceId: source.id });
          }
        }}
      >
        <summary className="cursor-pointer list-none text-sm font-semibold text-quiet-blue">
          Claims supported
        </summary>
        <ul className="mt-3 space-y-3">
          {claims.map((claim) => (
            <li className="rounded-lg bg-paper p-3" key={claim.id}>
              <ClaimLabel claim={claim} />
              <p className="mt-2 text-sm leading-6 text-ink/70">
                {claim.claimText}
              </p>
            </li>
          ))}
        </ul>
        {source.limitations ? (
          <p className="mt-3 text-sm leading-6 text-ink/70">
            <span className="font-semibold text-ink">Limitations:</span>{" "}
            {source.limitations}
          </p>
        ) : null}
      </details>
    </article>
  );
}

function ClaimLabel({ claim }: { claim: Claim }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getClaimTypeClassName(
        claim.claimType
      )}`}
    >
      {getClaimTypeLabel(claim.claimType)}
    </span>
  );
}
