"use client";

import { AppShell } from "@/components/AppShell";
import { PrimaryButton } from "@/components/PrimaryButton";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <AppShell>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-5 py-16 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-moss">
          Something went wrong
        </p>
        <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
          The prototype hit a temporary issue.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-ink/70">
          Try reloading the current flow. If it keeps happening, return home and
          restart the story.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
            onClick={reset}
            type="button"
          >
            Try again
          </button>
          <PrimaryButton href="/">Return home</PrimaryButton>
        </div>
      </main>
    </AppShell>
  );
}
