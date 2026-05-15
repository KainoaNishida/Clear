export type StoryStage =
  | "overview"
  | "context"
  | "context_check"
  | "readiness"
  | "article"
  | "synthesis";

export type ContextCheckResult = {
  answeredQuestionIds: string[];
  missedConceptIds: string[];
  recommendedConceptIds: string[];
  understoodConceptIds: string[];
};
