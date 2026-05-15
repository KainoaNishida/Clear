"use client";

import { useState } from "react";

import type { SynthesisInteraction as ClearSynthesisInteraction } from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type SynthesisInteractionProps = {
  interaction: ClearSynthesisInteraction;
  onComplete: (optionIds: string[]) => void;
};

export function SynthesisInteraction({
  interaction,
  onComplete
}: SynthesisInteractionProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  function selectOption(optionId: string) {
    setSelectedOptionId(optionId);
    trackInteraction("completed_synthesis", {
      synthesisInteractionId: interaction.id,
      optionId
    });
    onComplete([optionId]);
  }

  return (
    <section
      className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-8"
      id="synthesis"
    >
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
            Lightweight synthesis
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-tight text-ink">
            {interaction.prompt}
          </h2>
          <p className="mt-4 text-sm leading-6 text-ink/65">
            Pick the closest fit. This is about what became clearer, not about
            scoring your opinion.
          </p>
        </div>
        <div className="grid gap-2">
          {interaction.options.map((option) => {
            const isSelected = selectedOptionId === option.id;

            return (
              <button
                aria-pressed={isSelected}
                className={`rounded-lg border px-4 py-3 text-left text-sm leading-5 transition focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper ${
                  isSelected
                    ? "border-moss bg-oat/70 font-semibold text-ink"
                    : "border-line bg-paper-soft text-ink/70 hover:border-moss hover:text-ink"
                }`}
                key={option.id}
                onClick={() => selectOption(option.id)}
                type="button"
              >
                {option.label}
              </button>
            );
          })}
          {selectedOptionId ? (
            <p className="mt-2 rounded-lg bg-paper p-3 text-sm leading-6 text-ink/70">
              Noted. Clear can use this kind of signal to improve future
              context, without treating one tap as an ideology label.
            </p>
          ) : null}
          {interaction.followUpPrompt ? (
            <p className="border-t border-line pt-4 text-sm leading-6 text-ink/65">
              {interaction.followUpPrompt}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
