import type { ConceptRequirement, GlossaryTerm } from "./concept";
import type {
  ContextCheck,
  SynthesisInteraction
} from "./interaction";
import type { Perspective } from "./perspective";
import type { Claim, Source } from "./source";

export type StoryDomain =
  | "voting_rights"
  | "elections"
  | "supreme_court"
  | "constitutional_law"
  | "civil_rights"
  | "economics"
  | "immigration"
  | "foreign_policy"
  | "healthcare"
  | "climate"
  | "regulation"
  | "media_literacy";

export type ContextLevel = "low" | "medium" | "high";

export type EditorialStatus = "draft" | "needs_review" | "published";

export type StorySectionType =
  | "summary"
  | "why_it_matters"
  | "background"
  | "timeline_context"
  | "legal_conflict"
  | "decision"
  | "impact"
  | "uncertainty"
  | "perspective_intro";

export type AnnotatedTextSegment = {
  id: string;
  text: string;
  glossaryTermId?: string;
  conceptId?: string;
  actorId?: string;
  sourceId?: string;
  claimId?: string;
};

export type StorySection = {
  id: string;
  storyId: string;
  heading: string;
  sectionType: StorySectionType;
  order: number;
  body: AnnotatedTextSegment[];
  keyTakeaway?: string;
  relatedConceptIds?: string[];
  relatedActorIds?: string[];
  relatedSourceIds?: string[];
  relatedClaimIds?: string[];
};

export type ActorType =
  | "court"
  | "state_government"
  | "federal_government"
  | "plaintiff"
  | "defendant"
  | "advocacy_group"
  | "law"
  | "affected_group"
  | "judge_or_justice"
  | "agency"
  | "expert"
  | "political_party";

export type Actor = {
  id: string;
  name: string;
  type: ActorType;
  shortDescription: string;
  roleInStory: string;
  positionSummary?: string;
  whyItMatters: string;
  relatedSourceIds?: string[];
};

export type TimelineEvent = {
  id: string;
  storyId: string;
  date?: string;
  displayDate: string;
  title: string;
  description: string;
  significance: string;
  relatedActorIds?: string[];
  relatedSourceIds?: string[];
};

export type Story = {
  id: string;
  title: string;
  shortTitle: string;
  dek: string;
  canonicalEventDate?: string;
  publishedAt: string;
  updatedAt: string;
  domain: StoryDomain[];
  topicTags: string[];
  contextLevel: ContextLevel;
  estimatedReadTimeMinutes: number;
  summary: string;
  whyItMatters: string;
  centralQuestion: string;
  requiredConcepts: ConceptRequirement[];
  sections: StorySection[];
  actors: Actor[];
  timeline: TimelineEvent[];
  claims: Claim[];
  perspectives: Perspective[];
  sources: Source[];
  glossaryTerms: GlossaryTerm[];
  contextCheck?: ContextCheck;
  synthesisInteraction?: SynthesisInteraction;
  editorialStatus: EditorialStatus;
};
