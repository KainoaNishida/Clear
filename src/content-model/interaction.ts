export type ContextCheckAnswerType =
  | "multiple_choice"
  | "true_false"
  | "short_text";

export type SynthesisInteractionType =
  | "single_select"
  | "multi_select"
  | "rank"
  | "optional_text";

export type SignalType =
  | "opened_concept"
  | "marked_concept_familiar"
  | "missed_context_question"
  | "clicked_glossary_term"
  | "opened_actor_card"
  | "opened_source"
  | "viewed_perspective"
  | "opened_counterargument"
  | "completed_synthesis"
  | "requested_more_context";

export type ContextCheck = {
  id: string;
  storyId: string;
  title: string;
  description: string;
  questions: ContextCheckQuestion[];
  resultRules: ContextCheckResultRule[];
};

export type ContextCheckQuestion = {
  id: string;
  conceptId: string;
  questionText: string;
  answerType: ContextCheckAnswerType;
  choices?: string[];
  correctAnswer?: string | number | boolean;
  explanation: string;
};

export type ContextCheckResultRule = {
  condition: string;
  recommendedConceptIds: string[];
  message: string;
};

export type SynthesisInteraction = {
  id: string;
  storyId: string;
  prompt: string;
  interactionType: SynthesisInteractionType;
  options: SynthesisOption[];
  followUpPrompt?: string;
};

export type SynthesisOption = {
  id: string;
  label: string;
  meaning: string;
  updates?: InteractionUpdate[];
};

export type InteractionUpdate = {
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
};

export type UserInteractionSignal = {
  id: string;
  userId: string;
  storyId: string;
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
  createdAt: string;
};
