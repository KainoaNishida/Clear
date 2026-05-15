import type { Concept, StoryDraft, ValidationIssue } from "@/src/content-model";

import { validateStory } from "./validateStory";

export function validateStoryDraft(
  draft: StoryDraft,
  concepts: Concept[]
): ValidationIssue[] {
  const issues: ValidationIssue[] = [...draft.validationIssues];

  if (!draft.story) {
    issues.push({
      id: `draft-story-missing-${draft.id}`,
      severity: "warning",
      objectId: draft.id,
      ruleId: "draft_story_missing",
      message:
        "Draft has not yet produced a published Story object; editor review cannot publish until it does."
    });
    return issues;
  }

  return [...issues, ...validateStory({ story: draft.story, concepts })];
}
