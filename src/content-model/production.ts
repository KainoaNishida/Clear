import type { ConceptRequirement } from "./concept";
import type { ContextCheck, SignalType } from "./interaction";
import type { Perspective } from "./perspective";
import type { Claim, Source, SourceType } from "./source";
import type { Actor, Story, TimelineEvent } from "./story";

export type SourceStorageStatus =
  | "metadata_only"
  | "excerpt_only"
  | "full_text_allowed";

export type RawSourceType = SourceType | "unknown";

export type RawSourceDocument = {
  id: string;
  url?: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType: RawSourceType;
  fetchedAt: string;
  publishedAt?: string;
  rawText?: string;
  excerpt?: string;
  storageStatus: SourceStorageStatus;
  editorNotes?: string;
  contentHash?: string;
};

export type NormalizedSourceDocument = {
  id: string;
  rawSourceId: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType: SourceType;
  url?: string;
  datePublished?: string;
  normalizedText: string;
  excerpt?: string;
  storageStatus: SourceStorageStatus;
  contentHash: string;
  whyIncluded: string;
  limitations?: string;
};

export type ExtractedClaimType =
  | "reported_fact"
  | "legal_interpretation"
  | "historical_context"
  | "impact_prediction"
  | "quoted_argument"
  | "uncertainty";

export type ExtractedClaim = {
  id: string;
  sourceId: string;
  text: string;
  claimType: ExtractedClaimType;
  confidence: "high" | "medium" | "low";
  needsEditorialReview: boolean;
};

export type DraftStatus =
  | "intake"
  | "generated"
  | "needs_review"
  | "approved"
  | "published"
  | "rejected";

export type StoryDraft = {
  id: string;
  slug: string;
  title: string;
  status: DraftStatus;
  sourceDocumentIds: string[];
  normalizedSources: NormalizedSourceDocument[];
  candidateClaims: ExtractedClaim[];
  conceptRequirements: ConceptRequirement[];
  suggestedActors: Actor[];
  suggestedTimeline: TimelineEvent[];
  suggestedPerspectives: Perspective[];
  story?: Story;
  validationIssues: ValidationIssue[];
  createdAt: string;
  updatedAt: string;
};

export type StoryVersionStatus = "draft" | "published" | "archived";

export type StoryVersion = {
  id: string;
  storyId: string;
  slug: string;
  version: number;
  status: StoryVersionStatus;
  story: Story;
  sourceDocumentIds: string[];
  publishedAt?: string;
  publishedByEditorId?: string;
  createdAt: string;
};

export type PipelineJobType =
  | "source_normalization"
  | "claim_extraction"
  | "concept_mapping"
  | "story_drafting"
  | "story_validation"
  | "publication";

export type PipelineJobStatus =
  | "queued"
  | "running"
  | "blocked"
  | "completed"
  | "failed";

export type PipelineJob = {
  id: string;
  type: PipelineJobType;
  status: PipelineJobStatus;
  draftId?: string;
  sourceDocumentIds: string[];
  input: Record<string, unknown>;
  output?: Record<string, unknown>;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
};

export type ValidationIssueSeverity = "error" | "warning";

export type ValidationIssue = {
  id: string;
  severity: ValidationIssueSeverity;
  objectId: string;
  message: string;
  ruleId: string;
};

export type InteractionEvent = {
  id: string;
  anonymousUserId?: string;
  userId?: string;
  storyId: string;
  signalType: SignalType;
  targetId?: string;
  value?: string | number | boolean;
  createdAt: string;
};

export type EditorUser = {
  id: string;
  email: string;
  displayName: string;
  role: "editor" | "admin";
  createdAt: string;
};

export type SourceIntakeInput = {
  url?: string;
  pastedText?: string;
  uploadedFileName?: string;
  title: string;
  publisher: string;
  sourceType?: RawSourceType;
  storageStatus?: SourceStorageStatus;
  editorNotes?: string;
};

export type StoryDraftReview = {
  draft: StoryDraft;
  validationSummary: {
    errors: number;
    warnings: number;
    canPublish: boolean;
  };
  contextCheck?: ContextCheck;
  claimCoverage: Array<{
    claimId: string;
    claimText: string;
    sourceCount: number;
  }>;
  sourceCoverage: Array<{
    sourceId: string;
    title: string;
    claimsSupported: number;
  }>;
  publishedStory?: Source;
  approvedClaims?: Claim[];
};
