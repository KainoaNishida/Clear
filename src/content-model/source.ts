export type SourceType =
  | "primary"
  | "court_opinion"
  | "statute"
  | "government"
  | "news_reporting"
  | "legal_analysis"
  | "advocacy"
  | "academic"
  | "data"
  | "opinion";

export type ClaimType =
  | "factual"
  | "legal_interpretation"
  | "historical_context"
  | "impact_prediction"
  | "perspective_summary"
  | "uncertainty";

export type ConfidenceLevel = "high" | "medium" | "low";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  author?: string;
  sourceType: SourceType;
  datePublished?: string;
  url?: string;
  claimsSupported: string[];
  perspectiveOrRole?: string;
  whyIncluded: string;
  limitations?: string;
};

export type Claim = {
  id: string;
  storyId: string;
  claimText: string;
  claimType: ClaimType;
  confidenceLevel: ConfidenceLevel;
  sourceIds: string[];
  appearsInSectionIds?: string[];
};
