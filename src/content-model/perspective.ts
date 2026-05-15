export type PerspectiveType =
  | "legal"
  | "civil_rights"
  | "constitutional"
  | "administrative"
  | "democratic_representation"
  | "partisan_power"
  | "historical"
  | "institutional_legitimacy";

export type Counterargument = {
  id: string;
  targetPerspectiveId: string;
  argumentText: string;
  whyItMatters: string;
  whatWouldStrengthenIt?: string;
  whatWouldWeakenIt?: string;
  relatedSourceIds?: string[];
};

export type Perspective = {
  id: string;
  storyId: string;
  title: string;
  perspectiveType: PerspectiveType;
  mainClaim: string;
  underlyingValue: string;
  supportingArgument: string;
  evidenceSummary?: string;
  tradeoff: string;
  strongestCounterargument: Counterargument;
  relatedSourceIds?: string[];
};
