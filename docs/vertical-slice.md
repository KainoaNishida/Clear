# Clear Louisiana v. Callais Vertical Slice Spec

## Purpose

The Louisiana v. Callais vertical slice should prove the core product thesis of Clear:

> A user can read one complex political story and understand it better because Clear gives them the civic context, legal concepts, named actors, source transparency, perspectives, and counterarguments that normal news usually leaves out.

This slice is not meant to prove that Clear can cover every news story. It is meant to prove that Clear can take one important, context-heavy political event and turn it into an accessible, structured, intellectually serious reading experience.

---

## Why This Story

Louisiana v. Callais is a strong first story because a normal headline is not enough to understand it.

A user needs background knowledge about:

- Voting Rights Act
- Section 2 of the Voting Rights Act
- redistricting
- majority-minority districts
- racial gerrymandering
- racial vote dilution
- Equal Protection Clause
- strict scrutiny
- Supreme Court review
- race-conscious legal remedies

The story naturally creates a tension between two serious civic values:

1. protecting minority voting power
2. limiting government use of race in district drawing

---

## Prototype Hypothesis

If Clear gives users structured context before and during the article, then users will feel more capable of understanding a difficult voting-rights story without feeling like they are taking a civics course.

The prototype should test whether users can move from:

> “I have heard of this case, but I do not really understand what is happening.”

To:

> “I understand the case, the background concepts, the main actors, the competing arguments, and what I am still unsure about.”

---

## Target User for This Slice

The target user is a politically curious young adult or newer voter who wants to understand politics but feels overwhelmed by:

- legal language
- partisan discourse
- missing background knowledge
- institutional complexity
- conflicting interpretations

The product should assume curiosity, not expertise.

---

## Primary User Goal

The user wants to understand what Louisiana v. Callais means and why people disagree about it.

The user should be able to answer:

- What happened?
- Why does it matter?
- What background concepts do I need?
- Who is involved?
- What are the strongest arguments on each side?
- What are the tradeoffs?
- What sources support the explanation?
- What do I think, or what am I still unsure about?

---

## High-Level User Flow

```txt
Daily / Home
→ Story Card: Louisiana v. Callais
→ Story Intro
→ Context You May Need
→ Optional Context Check
→ Readiness Screen
→ Micro-lessons for selected concepts
→ Full Story Breakdown
→ Inline Clickable Definitions
→ Key Actors and Institutions
→ Timeline
→ Perspective Comparison
→ Counterargument Exploration
→ Source Transparency
→ Lightweight Synthesis
```

---

## Screen 1: Daily / Home

### Purpose

Show the user that Louisiana v. Callais is one important story worth understanding.

### Content

- story title
- one-sentence summary
- topic tags
- estimated context level
- required concepts preview
- call to action

### Example Copy

**Louisiana v. Callais**

The Supreme Court ruled on whether Louisiana’s congressional map used race unlawfully while trying to comply with the Voting Rights Act.

Topics:

- Voting Rights
- Supreme Court
- Redistricting

Context level:

- Medium-High

CTA:

> Understand this story

---

## Screen 2: Story Intro

### Purpose

Give the user a simple entry point before the context layer.

### Example Copy

The Supreme Court ruled that Louisiana’s congressional map raised constitutional problems because race played too large a role in how one district was drawn. But the case is complicated because Louisiana argued that race-conscious districting was connected to compliance with the Voting Rights Act, a federal law designed to protect minority voters from discrimination.

To understand the dispute, you need to know why race can sometimes be relevant in voting-rights law, but also why race-based government decisions can trigger constitutional concerns.

CTA:

> Continue

---

## Screen 3: Context You May Need

### Purpose

Replace quiz-like framing with a helpful context gateway.

### Recommended Labels

- Context you may need
- Before you read
- What this story assumes
- Key background

### Concept Cards

Show 4–6 concept cards:

1. Voting Rights Act
2. Section 2
3. Majority-minority district
4. Racial gerrymandering
5. Equal Protection Clause
6. Strict scrutiny

Each concept card includes:

- concept name
- one-sentence definition
- why it matters in this story
- common confusion
- user action

### Example Card

**Majority-minority district**

Simple version:

> A voting district where a racial or ethnic minority group makes up most of the voting-age population.

Why it matters here:

> Louisiana’s map dispute centered partly on whether the state needed an additional district where Black voters had a stronger chance to elect their preferred candidate.

Actions:

- I know this
- Explain more

---

## Screen 4: Optional Context Check

### Purpose

Check whether the user understands the minimum background required to read the story intelligently.

### Tone

The check should feel diagnostic and helpful, not evaluative.

### Recommended Copy

> Want to check your context first?

> Three quick questions can help Clear decide which explanations to show as you read.

### Example Question

What is the Voting Rights Act mainly meant to protect against?

A. States changing election dates
B. Racial discrimination in voting
C. Political parties choosing candidates
D. The Supreme Court reviewing elections

Correct answer: B

Explanation:

> The Voting Rights Act is a federal civil-rights law designed to protect against racial discrimination in voting.

### Result States

If user understands the basics:

> You have the basic context. Clear will still define key terms as they appear.

If user misses concepts:

> A few concepts may be worth reviewing first.

Then show recommended concept cards.

### Constraint

Do not show a score like “2/3” as the main result.

---

## Screen 5: Readiness Screen

### Purpose

Bridge the context phase and the article.

### Example Copy

**You’re ready to read.**

You have the basic context for:

- Voting Rights Act
- majority-minority districts
- racial gerrymandering

Worth reviewing:

- Equal Protection
- strict scrutiny

As you read, Clear will define key terms and show actors, sources, and counterarguments where they matter.

CTA:

> Read the story

---

## Screen 6: Full Story Breakdown

### Purpose

Present the actual story after the user has enough context.

### Required Sections

1. What happened
2. Why it matters
3. How we got here
4. The legal conflict
5. What the Court said
6. Why people disagree
7. What this could affect next
8. What remains uncertain

---

## Inline Clickable Definitions

### Purpose

Complex terms inside the story can be clickable. When the user taps a highlighted term, Clear expands a short definition without forcing the user to leave the article.

### Include Now

Build this in the vertical slice, but keep it manually curated.

### Defer

- automatic complex-word detection
- AI-generated definitions in real time
- user-customized vocabulary levels
- full cross-article glossary search

### Example Inline Terms

- Section 2
- racial gerrymandering
- racial vote dilution
- strict scrutiny
- Equal Protection Clause
- majority-minority district
- compelling interest
- narrowly tailored
- racially polarized voting
- redistricting

---

## Key Actors and Institutions

Initial actor cards:

- Supreme Court of the United States
- Louisiana Legislature
- Black voters in Louisiana
- Voting Rights Act
- Equal Protection Clause
- Civil rights and voting-rights advocates
- Challengers to the race-conscious map

Each actor card should answer:

1. Who are they?
2. What role do they play?
3. What do they want or argue?
4. Why do they matter?

---

## Timeline

Suggested timeline events:

1. Louisiana redraws congressional districts after the 2020 Census.
2. Plaintiffs challenge the map under Section 2 of the Voting Rights Act.
3. A court finds concerns that the map may dilute Black voting power.
4. Louisiana creates a new map with another majority-Black district.
5. The new map is challenged as a racial gerrymander.
6. Lower court finds constitutional problems with the new district.
7. Supreme Court reviews the case.
8. Supreme Court decision changes the legal landscape around Section 2 and race-conscious districting.

---

## Perspective Comparison

### Perspective 1: Minority Representation / Voting Rights

Main claim:

> Race-conscious districting may sometimes be necessary to prevent minority voters from having their political power diluted.

Underlying value:

> Equal political opportunity.

Tradeoff:

> The government may need to consider race to remedy racial inequality in voting power.

Strongest counterargument:

> Using race as a central map-drawing factor can conflict with the Constitution’s limits on racial classification.

### Perspective 2: Equal Protection / Race-Neutral Government

Main claim:

> The government should not sort voters by race unless it has an extremely strong legal justification.

Underlying value:

> Constitutional limits on race-based government action.

Tradeoff:

> Some minority voters may have less electoral influence if states cannot use race-conscious remedies as easily.

Strongest counterargument:

> A formally race-neutral approach may ignore real patterns of racial vote dilution.

### Perspective 3: Election Administration / State Flexibility

Main claim:

> States need clear rules for drawing maps without being trapped between violating the Voting Rights Act and violating the Constitution.

Underlying value:

> Governability and legal clarity.

### Perspective 4: Democratic Power / Partisan Consequences

Main claim:

> The decision matters not only as a legal ruling but also because redistricting affects partisan control and representation.

Underlying value:

> Fair democratic representation.

---

## Source Transparency

Avoid:

- reliability percentages
- simplistic good/bad source labels
- claims of perfect neutrality

Show:

- source type
- publisher
- claims supported
- why included
- limitations

---

## Lightweight Synthesis

Recommended prompt:

> After reading, what changed?

Options:

- I understand the issue better, but my view did not change.
- I understand the opposing argument better.
- I am less sure than before.
- I changed my view somewhat.
- I still need more context.

Follow-up prompt:

> Which part helped most?

Options:

- the legal background
- the timeline
- the actor cards
- the perspectives
- the counterargument
- the sources
- the definitions

---

## Success Criteria

The prototype succeeds if users can say:

- I understand the basic facts of the case.
- I understand the key legal and civic concepts involved.
- I know who the major actors and institutions are.
- I understand why different groups interpret the case differently.
- I can identify the strongest argument for more than one perspective.
- I understand at least one serious counterargument to my initial view.
- I know what I am still unsure about.
- The experience felt helpful, not like homework.
