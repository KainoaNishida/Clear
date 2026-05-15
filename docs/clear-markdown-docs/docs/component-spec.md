# Clear Component Spec

## Purpose

This document defines the main UI components for the Clear Louisiana v. Callais vertical slice.

Components should render structured story data from `packages/content-seed` using types from `packages/content-model`.

The UI should feel like an intelligent reading companion, not a school assignment.

---

## Page Route

```txt
/story/louisiana-v-callais
```

---

## Component Tree

```txt
StoryExperience
├── StoryOverview
├── ContextPath
│   └── ConceptCard
├── ContextCheck
│   └── ContextCheckQuestion
├── ReadinessScreen
├── ArticleReader
│   ├── StorySection
│   ├── AnnotatedText
│   └── InlineDefinition
├── ActorGrid
│   └── ActorCard
├── Timeline
│   └── TimelineEvent
├── PerspectiveComparison
│   ├── PerspectiveCard
│   └── CounterargumentPanel
├── SourceTransparency
│   └── SourceCard
└── SynthesisInteraction
```

---

## StoryExperience

### Purpose

Controls the staged reading flow.

### Props

```ts
type StoryExperienceProps = {
  story: Story;
};
```

### Responsibilities

- manage current stage
- store local context check answers
- store reviewed concepts
- allow skip to article
- pass story data to child components

### Stages

```ts
type StoryStage =
  | "overview"
  | "context"
  | "context_check"
  | "readiness"
  | "article"
  | "synthesis";
```

---

## StoryOverview

### Purpose

Introduce the story and motivate the context path.

### Props

```ts
type StoryOverviewProps = {
  story: Story;
  onContinue: () => void;
  onSkipToArticle: () => void;
};
```

### Content

- title
- dek
- summary
- why this is hard
- topic tags
- context level
- CTA: “Start with context”
- secondary action: “Skip to story”

---

## ContextPath

### Purpose

Present the concepts the user should understand before reading.

### Props

```ts
type ContextPathProps = {
  story: Story;
  concepts: Concept[];
  reviewedConceptIds: string[];
  onMarkFamiliar: (conceptId: string) => void;
  onOpenConcept: (conceptId: string) => void;
  onStartCheck: () => void;
  onContinue: () => void;
};
```

### Product Rules

- Do not call this a lesson.
- Do not call this a quiz.
- Keep cards short.
- Include “why it matters here.”

---

## ConceptCard

```ts
type ConceptCardProps = {
  concept: Concept;
  requirement?: ConceptRequirement;
  isReviewed?: boolean;
  onMarkFamiliar?: () => void;
  onExplainMore?: () => void;
};
```

Content:

- concept name
- short definition
- why it matters here
- common confusion if available
- actions: “I know this,” “Explain more”

---

## ContextCheck

```ts
type ContextCheckProps = {
  contextCheck: ContextCheck;
  onComplete: (result: ContextCheckResult) => void;
  onSkip: () => void;
};

type ContextCheckResult = {
  answeredQuestionIds: string[];
  missedConceptIds: string[];
  recommendedConceptIds: string[];
};
```

Product rules:

- Do not show “quiz” in the UI.
- Do not show score-first results.
- Explain each answer after selection.
- Recommend concepts to review.
- Allow continuing even if answers are missed.

---

## ReadinessScreen

```ts
type ReadinessScreenProps = {
  understoodConceptIds: string[];
  recommendedConceptIds: string[];
  concepts: Concept[];
  onReviewConcept: (conceptId: string) => void;
  onContinue: () => void;
};
```

Content:

- heading: “Ready to read”
- understood concepts
- worth reviewing concepts
- reminder that definitions will appear while reading
- CTA: “Read the story”

---

## ArticleReader

```ts
type ArticleReaderProps = {
  story: Story;
  onOpenGlossaryTerm?: (termId: string) => void;
  onOpenSource?: (sourceId: string) => void;
  onOpenActor?: (actorId: string) => void;
  onOpenConcept?: (conceptId: string) => void;
};
```

Product rules:

- Article should read like a serious article, not a textbook.
- Do not over-highlight terms.
- Inline definitions should help at the moment of confusion.

---

## InlineDefinition

```ts
type InlineDefinitionProps = {
  term: GlossaryTerm;
  onOpenConcept?: (conceptId: string) => void;
};
```

Content:

- label
- short definition
- why it matters here
- related concept action if available

Accessibility:

- clickable text must be keyboard accessible
- popover must be dismissible
- definitions should be screen-reader accessible

---

## ActorCard

```ts
type ActorCardProps = {
  actor: Actor;
};
```

Content:

- name
- type
- short description
- role in story
- position summary if available
- why it matters

---

## Timeline

```ts
type TimelineProps = {
  events: TimelineEvent[];
};
```

Product rules:

- Keep concise.
- Clarify sequence and causality.
- Do not include every procedural detail.

---

## SourceTransparency

```ts
type SourceTransparencyProps = {
  sources: Source[];
  claims: Claim[];
};
```

Content:

- source cards
- claim-source relationships
- source type labels
- why included
- limitations

Product rules:

- No reliability percentages.
- Label source type clearly.
- Explain what each source is doing in the story.

---

## PerspectiveComparison

```ts
type PerspectiveComparisonProps = {
  perspectives: Perspective[];
};
```

Product rules:

- Do not present shallow “both sides.”
- Include only serious perspectives that clarify the issue.
- Show tradeoffs and counterarguments.

---

## SynthesisInteraction

```ts
type SynthesisInteractionProps = {
  interaction: SynthesisInteraction;
  onComplete: (optionIds: string[]) => void;
};
```

Product rules:

- Do not require typing.
- Make text input optional.
- Track uncertainty and learning, not ideology.

---

## Visual Tone

Clear should feel:

- calm
- modern
- serious
- accessible
- polished
- trustworthy

Avoid:

- cartoonish gamification
- classroom aesthetics
- heavy dashboards
- political team colors
- overuse of badges
- aggressive notification patterns
