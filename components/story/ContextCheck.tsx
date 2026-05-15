"use client";

import { useMemo, useState } from "react";

import {
  isContextAnswerHelpful,
  uniqueStrings
} from "@/components/story/storyUtils";
import type { ContextCheckResult } from "@/components/story/types";
import type { ContextCheck as ClearContextCheck } from "@/src/content-model";
import { trackInteraction } from "@/src/utils/interactionTracking";

type ContextCheckProps = {
  contextCheck: ClearContextCheck;
  onComplete: (result: ContextCheckResult) => void;
  onSkip: () => void;
};

export function ContextCheck({
  contextCheck,
  onComplete,
  onSkip
}: ContextCheckProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hasReviewedResult, setHasReviewedResult] = useState(false);

  const questions = contextCheck.questions;
  const answeredCount = Object.keys(answers).length;
  const missedConceptIds = useMemo(
    () =>
      questions
        .filter(
          (question) =>
            answers[question.id] !== undefined &&
            !isContextAnswerHelpful(question.correctAnswer, answers[question.id])
        )
        .map((question) => question.conceptId),
    [answers, questions]
  );
  const understoodConceptIds = useMemo(
    () =>
      questions
        .filter((question) =>
          isContextAnswerHelpful(question.correctAnswer, answers[question.id])
        )
        .map((question) => question.conceptId),
    [answers, questions]
  );
  const recommendationRule =
    missedConceptIds.length > 0
      ? contextCheck.resultRules.find(
          (rule) => rule.condition === "missed_any_question"
        )
      : contextCheck.resultRules.find(
          (rule) => rule.condition === "all_questions_correct"
        );
  const recommendedConceptIds = uniqueStrings([
    ...missedConceptIds,
    ...(recommendationRule?.recommendedConceptIds ?? [])
  ]);

  function completeCheck() {
    const result = {
      answeredQuestionIds: Object.keys(answers),
      missedConceptIds: uniqueStrings(missedConceptIds),
      recommendedConceptIds,
      understoodConceptIds: uniqueStrings(understoodConceptIds)
    };

    for (const conceptId of result.missedConceptIds) {
      trackInteraction("missed_context_question", {
        conceptId,
        contextCheckId: contextCheck.id
      });
    }

    onComplete(result);
  }

  return (
    <section
      className="rounded-lg border border-line bg-paper-soft p-5 shadow-soft sm:p-8"
      id="context-check"
    >
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[320px_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
            Context check
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            {contextCheck.title}
          </h2>
          <p className="mt-4 text-sm leading-6 text-ink/65">
            {contextCheck.description}
          </p>
          <p className="mt-4 rounded-lg bg-paper p-3 text-sm leading-6 text-ink/65">
            Answer what you can. The goal is to point useful context toward the
            article, not to grade you.
          </p>
        </div>

        <div className="space-y-4">
          {questions.map((question, index) => {
            const selectedAnswer = answers[question.id];
            const hasAnswer = selectedAnswer !== undefined;
            const isHelpful = isContextAnswerHelpful(
              question.correctAnswer,
              selectedAnswer
            );

            return (
              <article
                className="rounded-lg border border-line bg-paper p-4"
                key={question.id}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">
                  Check {index + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-7 text-ink">
                  {question.questionText}
                </h3>
                <div className="mt-4 grid gap-2">
                  {question.choices?.map((choice, choiceIndex) => {
                    const choiceValue = String(choiceIndex);
                    const isSelected = selectedAnswer === choiceValue;

                    return (
                      <button
                        aria-pressed={isSelected}
                        className={`rounded-lg border px-4 py-3 text-left text-sm leading-5 transition focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper ${
                          isSelected
                            ? "border-moss bg-oat/70 font-semibold text-ink"
                            : "border-line bg-paper-soft text-ink/70 hover:border-moss hover:text-ink"
                        }`}
                        key={choice}
                        onClick={() =>
                          setAnswers((current) => ({
                            ...current,
                            [question.id]: choiceValue
                          }))
                        }
                        type="button"
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
                {hasAnswer ? (
                  <div
                    className={`mt-4 rounded-lg p-3 text-sm leading-6 ${
                      isHelpful
                        ? "bg-moss/10 text-ink"
                        : "bg-oat/70 text-ink/75"
                    }`}
                  >
                    <p className="font-semibold">
                      {isHelpful ? "Ready to read" : "Worth reviewing"}
                    </p>
                    <p className="mt-1">{question.explanation}</p>
                  </div>
                ) : null}
              </article>
            );
          })}

          {answeredCount === questions.length ? (
            <div className="rounded-lg border border-line bg-paper p-4">
              <p className="text-sm font-semibold text-ink">
                {recommendationRule?.message ?? "You are ready to keep going."}
              </p>
              {recommendedConceptIds.length > 0 ? (
                <p className="mt-2 text-sm leading-6 text-ink/65">
                  Clear will keep the relevant concepts close as you read.
                </p>
              ) : null}
              <button
                className="mt-4 min-h-11 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-paper-soft transition hover:bg-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
                onClick={() => {
                  setHasReviewedResult(true);
                  completeCheck();
                }}
                type="button"
              >
                Continue
              </button>
            </div>
          ) : null}

          <div className="flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-ink/60">
              {answeredCount} of {questions.length} answered
            </p>
            <button
              className="min-h-11 rounded-lg border border-line bg-paper px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-paper"
              onClick={() => {
                if (!hasReviewedResult) {
                  onSkip();
                }
              }}
              type="button"
            >
              Continue anyway
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
