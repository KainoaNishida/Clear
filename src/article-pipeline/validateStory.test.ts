import { describe, expect, it } from "vitest";

import { louisianaCallaisConcepts, louisianaCallaisStory } from "@/src/content-seed";

import { validateStory } from "./validateStory";

describe("validateStory", () => {
  it("keeps the Louisiana v. Callais fixture free of blocking errors", () => {
    const issues = validateStory({
      story: louisianaCallaisStory,
      concepts: louisianaCallaisConcepts
    });

    expect(issues.filter((issue) => issue.severity === "error")).toEqual([]);
  });

  it("rejects factual claims without source support", () => {
    const story = {
      ...louisianaCallaisStory,
      claims: [
        {
          ...louisianaCallaisStory.claims[0],
          claimType: "factual" as const,
          sourceIds: []
        }
      ]
    };

    const issues = validateStory({
      story,
      concepts: louisianaCallaisConcepts
    });

    expect(
      issues.some((issue) => issue.ruleId === "factual_claim_source_required")
    ).toBe(true);
  });
});
