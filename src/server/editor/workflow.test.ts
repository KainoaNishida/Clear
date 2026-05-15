import { describe, expect, it } from "vitest";

import { louisianaCallaisConcepts } from "@/src/content-seed";
import { buildDraftFromSourceIntake } from "@/src/server/editor/workflow";

describe("editor workflow", () => {
  it("creates a review-gated draft from source intake", () => {
    const draft = buildDraftFromSourceIntake({
      input: {
        title: "Court reviews voting map",
        publisher: "Example News",
        pastedText:
          "The court could affect future redistricting cases where voting rights and constitutional limits overlap.",
        sourceType: "news_reporting",
        storageStatus: "excerpt_only"
      },
      slug: "court-reviews-voting-map",
      concepts: louisianaCallaisConcepts
    });

    expect(draft.status).toBe("needs_review");
    expect(draft.normalizedSources).toHaveLength(1);
    expect(draft.validationIssues[0]?.ruleId).toBe("human_review_required");
  });
});
