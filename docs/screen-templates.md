# Clear Screen Templates

## Purpose

This document defines reusable screen templates for Clear stories. Each template describes what the screen is for, what user question it answers, what content it requires, what interactions it supports, what to avoid, and how to judge whether it works.

These templates are domain-flexible. They should support Louisiana v. Callais now and future stories in health, technology, business, science, climate, and other complex domains.

---

## Story Overview

### Purpose

Introduce the story as a meaningful tension, not just a topic.

### User Question

Why should I read this, and what will I understand afterward?

### Required Content

- story title
- short dek
- central tension
- why this is hard to understand
- reader promise
- topic tags
- estimated reading effort
- primary CTA
- secondary skip/read-now action

### Optional Content

- key actors preview
- "what you will be able to explain" checklist
- story freshness/update note
- one source-process note

### Interaction Rules

- Primary CTA should start with context.
- Secondary action can let users jump to the article.
- Do not force context before reading.
- Make the user feel invited, not tested.

### Anti-Patterns

- generic article summary
- oversized marketing hero
- dramatic clickbait
- school-like "learning objectives"
- too many tags or metadata chips

### Acceptance Checks

- The central tension is clear in one screen.
- The user knows why the story is difficult.
- The user knows what Clear will help them understand.
- The screen creates curiosity, not obligation.

---

## Context Path

### Purpose

Show the minimum background needed to understand the article.

### User Question

What do I need to know before the story makes sense?

### Required Content

- 3 to 5 must-have concepts
- concept name
- one-sentence definition
- why it matters here
- common confusion where useful
- mark familiar action
- explain more action

### Optional Content

- supporting concepts hidden behind "available while reading"
- concept prerequisites
- examples and non-examples
- short visual relationship map

### Interaction Rules

- Prioritize concepts by story importance.
- Do not show every possible concept upfront.
- Let users mark familiarity without creating a score.
- Use "Explain more" for optional depth.
- Let users continue whenever they want.

### Anti-Patterns

- large equal-weight concept grid
- lesson or course framing
- required completion
- vocabulary dump
- definitions without story relevance

### Acceptance Checks

- The user can name the story's prerequisite concepts.
- Each concept explains why it matters now.
- The screen feels useful rather than academic.
- The user is not blocked from reading.

---

## Optional Context Check

### Purpose

Help users identify context that may be worth reviewing.

### User Question

Do I have enough context to read this comfortably?

### Required Content

- short diagnostic prompt
- 2 to 4 low-stakes questions
- answer explanations after selection
- recommended concepts to review
- continue action
- skip action

### Optional Content

- "why this question matters" note
- section where the concept will reappear
- quick review card after a missed answer

### Interaction Rules

- Do not call this a quiz.
- Do not present a numeric score as the main result.
- Explain each answer in a helpful tone.
- Let users continue even when they miss answers.
- Track concept needs, not ideology.

### Anti-Patterns

- pass/fail states
- red error styling
- "wrong, try again"
- mandatory completion
- public or shareable results

### Acceptance Checks

- The user receives useful recommendations.
- The result increases confidence instead of shame.
- The article remains available at all times.

---

## Readiness Screen

### Purpose

Bridge preparation and reading.

### User Question

Am I ready to enter the article, and what help will stay nearby?

### Required Content

- "Ready to read" heading
- understood or reviewed concepts
- worth reviewing concepts
- reminder that definitions and sources will appear while reading
- article CTA

### Optional Content

- "you can still open context while reading" note
- estimated article time
- compact map of upcoming sections

### Interaction Rules

- Keep this screen brief.
- Make the article feel like the reward.
- Use reassuring copy.
- Allow review of recommended concepts without losing place.

### Anti-Patterns

- celebratory gamification
- score summary
- long explanation of product mechanics
- blocking language

### Acceptance Checks

- The user feels oriented.
- The next action is obvious.
- Worth-reviewing concepts are framed as support, not failure.

---

## Article Reader

### Purpose

Deliver the actual story with context available at the moment of need.

### User Question

What happened, why does it matter, and how should I understand the conflict?

### Required Content

- article title
- dek
- section headings
- section key takeaways
- article prose
- curated inline definitions
- claim labels for major claims
- active-section companion

### Optional Content

- source pills
- section progress
- "keep in mind" note
- "what changed here" transition

### Interaction Rules

- The article should read as an article, not a list of cards.
- Keep inline definitions subtle.
- Label predictions and uncertainty clearly.
- Do not over-highlight difficult words.
- Use section takeaways to support scanning.

### Anti-Patterns

- textbook-like prose
- long uninterrupted text walls
- over-annotation
- too many visible pills
- article replaced by summary cards

### Acceptance Checks

- The reader can follow the article without opening every support item.
- The section structure supports scanning and deep reading.
- Claim labels clarify rather than distract.
- Inline definitions reduce interruption.

---

## Reading Companion

### Purpose

Provide section-specific context beside the article.

### User Question

What should I keep in mind right now?

### Required Content

- active section title or selected term
- section key takeaway
- relevant concepts
- relevant terms
- relevant actors
- source trail
- important claim or uncertainty where useful

### Optional Content

- related concept card
- "why this source is included"
- "what this does not prove"
- compact timeline event
- "back to section context" action

### Interaction Rules

- On desktop, keep it sticky beside the article.
- On mobile, use a bottom sheet, drawer, or expandable panel.
- Update with the active section.
- Keep it compact by default.
- Never make the companion the main reading surface.

### Anti-Patterns

- mini-dashboard
- unrelated global glossary
- source dump
- all actors shown at once
- visual competition with article prose

### Acceptance Checks

- The companion makes the current section easier to understand.
- It changes as the story changes.
- It supports optional depth without forcing detours.
- It remains usable on mobile.

---

## Actors / Stakeholders

### Purpose

Make institutions, groups, companies, agencies, communities, and individuals concrete.

### User Question

Who is involved, what role do they play, and why do they matter?

### Required Content

- actor name
- actor type
- short description
- role in story
- why they matter

### Optional Content

- position summary
- constraints or incentives
- related sources
- related claims
- affected population note

### Interaction Rules

- Introduce actors when they first matter.
- Use full actor cards as a reference section.
- Avoid turning affected communities into abstract labels.
- Keep position summaries distinct from verified facts.

### Anti-Patterns

- actor cards as biography dumps
- unnamed abstractions only
- partisan team labels
- stereotypes or flattened communities

### Acceptance Checks

- The user can name the main actors.
- The user understands each actor's role and stakes.
- Actor context clarifies the story rather than adding clutter.

---

## Timeline / Sequence

### Purpose

Clarify sequence, causality, and procedural movement.

### User Question

How did we get here?

### Required Content

- concise event date or display date
- event title
- event description
- why it matters

### Optional Content

- related actor
- related source
- consequence tag
- uncertainty note
- "what this set up" transition

### Interaction Rules

- Include only events that change understanding.
- Prefer causality over completeness.
- Use expanded detail for procedural nuance.
- Keep dates clear and concrete.

### Anti-Patterns

- every procedural detail
- timeline as a data dump
- unclear ordering
- events without significance

### Acceptance Checks

- The user can explain the path to the current event.
- The timeline clarifies why the latest development matters.
- The timeline does not overwhelm the article.

---

## Claims + Sources

### Purpose

Make the evidence trail visible and understandable.

### User Question

What supports this claim, and what kind of claim is it?

### Required Content

- claim text
- claim type
- source title
- publisher
- source type
- why included
- claims supported
- limitations where relevant

### Optional Content

- author
- date
- URL
- source role or perspective
- confidence level
- "what this source cannot tell us"

### Interaction Rules

- Label facts, interpretations, predictions, and uncertainty differently.
- Do not use reliability percentages.
- Keep source detail expandable unless it is central to comprehension.
- Connect sources to claims rather than listing sources as a bibliography only.

### Anti-Patterns

- reliability scores
- trusted/untrusted badges
- source lists detached from claims
- burying limitations
- treating predictions as facts

### Acceptance Checks

- Major factual claims trace to sources.
- The user can tell what each source is doing.
- Limitations are visible when they matter.
- Source transparency builds trust without clutter.

---

## Perspectives + Counterarguments

### Purpose

Show serious disagreement without shallow both-sides framing.

### User Question

Why do thoughtful people disagree, and what are the strongest objections?

### Required Content

- perspective title
- main claim
- underlying value
- supporting argument
- tradeoff
- strongest counterargument

### Optional Content

- evidence summary
- related sources
- what would strengthen the perspective
- what would weaken it
- affected groups

### Interaction Rules

- Include only perspectives that clarify a real tension.
- Do not force symmetry.
- Show tradeoffs in plain language.
- Make counterarguments charitable and specific.
- Keep partisan consequences distinct from legal, scientific, or factual claims.

### Anti-Patterns

- shallow both-sides cards
- strawman counterarguments
- opinion masquerading as fact
- equal visual weight for fringe claims
- scoreboard framing

### Acceptance Checks

- The user understands more than one serious perspective.
- Each perspective has a value, argument, and tradeoff.
- Counterarguments are strong enough to make the reader think.

---

## Synthesis

### Purpose

Help users notice what changed in their understanding.

### User Question

What do I understand better, and what am I still unsure about?

### Required Content

- tap-based prompt
- low-friction options
- uncertainty option
- more-context option
- completion state

### Optional Content

- optional text input
- "which part helped most" follow-up
- suggested next context

### Interaction Rules

- Text input must be optional.
- Do not infer ideology from one tap.
- Track learning needs and uncertainty.
- Make completion feel calm, not performative.

### Anti-Patterns

- required essays
- ideological labeling
- share prompts
- grading the user's view
- false closure

### Acceptance Checks

- The user can complete synthesis in one tap.
- The interaction captures understanding signals without over-inference.
- The ending feels useful, not like homework.
