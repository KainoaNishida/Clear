# Clear Story Experience Playbook

## Purpose

This playbook defines the reusable story grammar for Clear. It should guide the redesign of Louisiana v. Callais and future stories across politics, health, technology, business, science, climate, and other complex domains.

Clear should feel like a narrative reading companion: the article remains the main event, while the product brings context, actors, sources, uncertainty, and disagreement into reach at the moment they help.

---

## Product North Star

Clear helps a curious reader move from:

> I saw the headline, but I do not really understand it.

To:

> I understand what happened, why it matters, what background I needed, who is involved, what the serious disagreements are, what evidence supports the explanation, and what remains uncertain.

The product should not tell the user what to think. It should make the issue understandable enough that the user can think for themselves.

---

## Experience Principle

The core Clear experience is not:

- a feed
- a normal article
- a course
- a quiz
- a dashboard
- a summary bot

It is:

- a guided article
- a context map
- a section-aware companion
- a source trail
- a disagreement structure
- a lightweight synthesis prompt

---

## Default Story Flow

```txt
Hook
-> Context Map
-> Readiness
-> Narrative Article
-> Moment-of-Need Companion
-> Structured Disagreement and Evidence
-> Synthesis
```

The sequence can be implemented as screens, sections, or a hybrid layout. The important rule is that each step should answer a reader question and create momentum toward the next step.

---

## Story Grammar

### 1. Hook

The hook gives the reader a reason to care and a reason to continue.

It should answer:

- What happened?
- Why is this hard to understand?
- What will I understand if I keep reading?

The hook should contain:

- story title
- short dek
- central tension
- reader promise
- estimated effort
- primary action

Good hook pattern:

> This story looks like one dispute, but it is really a collision between two duties. Clear will help you understand both before asking what you think.

Avoid:

- generic summaries
- clickbait
- moral pressure
- "everything you need to know" overclaims

### 2. Context Map

The context map shows the smallest set of concepts needed to understand the central tension.

It should answer:

- What background does this article assume?
- Which concepts are essential before I read?
- Which concepts can wait until they appear?

The context map should contain:

- 3 to 5 must-have concepts
- optional supporting concepts
- why each concept matters here
- common confusion where helpful
- mark familiar / explain more actions

Default rule:

- Show fewer concepts up front.
- Keep deeper concepts available in the companion.

### 3. Readiness

Readiness turns context into confidence.

It should answer:

- Am I ready to read?
- What will still be explained as I go?
- What might be worth reviewing?

The readiness screen should contain:

- "Ready to read" message
- understood or reviewed concepts
- worth reviewing concepts
- reminder that definitions and sources will appear while reading
- CTA to enter the article

Avoid:

- numeric score as the main result
- pass/fail language
- blocking the article

### 4. Narrative Article

The article remains the main event. It should read like a serious article, not a textbook.

It should answer:

- What happened?
- How did we get here?
- Why does it matter?
- What is the central conflict?
- What could happen next?
- What remains uncertain?

Default section rhythm:

```txt
Opening tension
What happened
Why it matters
How we got here
The core conflict
What actors are trying to do
What people disagree about
What this could affect
What remains uncertain
```

Each section should have:

- heading
- key takeaway
- concise article prose
- relevant companion items
- a small number of curated inline definitions
- claim/source links for major claims

### 5. Moment-of-Need Companion

The companion is the signature Clear pattern.

It should answer:

- What should I keep in mind while reading this section?
- What terms, actors, sources, or uncertainties matter right now?
- Can I go deeper without leaving the article?

Desktop behavior:

- sticky right-side companion
- updates with active section
- shows compact context, terms, actors, claims, and source trail

Mobile behavior:

- bottom sheet, drawer, or expandable section panel
- defaults to compact
- never blocks reading

The companion should contain only what helps the current section. It should not become a mini-dashboard.

### 6. Structured Disagreement and Evidence

Disagreement should appear after the reader understands the core facts and context.

It should answer:

- What are the serious perspectives?
- What value does each perspective prioritize?
- What argument supports it?
- What tradeoff does it accept?
- What is the strongest counterargument?
- What evidence or source role supports it?

Perspectives should not be artificial "both sides." Include a perspective only when it clarifies a real civic, scientific, economic, institutional, ethical, legal, technical, or practical tension.

### 7. Synthesis

Synthesis helps the user notice what changed.

It should answer:

- What do I understand better?
- What am I less sure about?
- What would I want to inspect next?

Synthesis should be tap-first and optional. Text input can exist, but the core flow should not depend on writing.

---

## Tone Rules

Clear should feel:

- serious
- alive
- calm
- curious
- useful
- respectful
- intellectually honest

Clear should not feel:

- academic
- scolding
- partisan
- generic
- gamified
- extractive
- performatively neutral

---

## Copy Rules

Prefer language that names user benefit:

- Context you may need
- What this story assumes
- Ready to read
- Worth reviewing
- Why it matters here
- Source trail
- What remains uncertain
- Strongest counterargument

Avoid language that creates evaluation pressure:

- quiz
- score
- failed
- wrong
- lesson
- assignment
- required reflection
- debate

---

## Visual Rhythm

The design should create a sense of movement through the story.

Use:

- strong opening hierarchy
- compact concept cards
- section-level takeaways
- a restrained companion panel
- visible but quiet claim labels
- source details on demand
- whitespace around major reading beats
- clear endings for sections

Avoid:

- equal-weight grids for everything
- cards inside cards
- large stacks of reference modules immediately after the article
- too many pills and badges
- progress UI that dominates the page
- decorative elements that do not carry meaning

---

## Future Content Model Recommendations

These are recommended future additions. They should not be implemented until the UI needs them.

```ts
type Story = {
  storyHook?: string;
  readerPromise?: string;
  domainTemplate?: StoryDomainTemplate;
};

type StorySection = {
  sectionRole?: SectionRole;
  companionItems?: CompanionItem[];
};

type StoryDomainTemplate =
  | "politics_legal"
  | "health"
  | "technology"
  | "business_economics"
  | "science"
  | "climate"
  | "foreign_policy";

type SectionRole =
  | "narrative_beat"
  | "context_beat"
  | "evidence_beat"
  | "disagreement_beat"
  | "uncertainty_beat"
  | "consequence_beat";
```

`companionItems` should be a section-specific list of concepts, actors, claims, sources, uncertainties, and "why this matters" cards.

---

## Template Acceptance Checks

A Clear story experience is ready when:

- the hook makes the central tension clear
- the context map shows only the most necessary upfront concepts
- the readiness moment increases confidence without judging the user
- the article has narrative momentum
- inline definitions are manually curated and not overused
- the companion changes with the current section
- actors appear when they clarify the story
- timelines explain sequence and causality
- claim/source relationships are visible without clutter
- perspectives include values, tradeoffs, and serious counterarguments
- synthesis works without typing
- the experience does not feel like school, a feed, or a dashboard
