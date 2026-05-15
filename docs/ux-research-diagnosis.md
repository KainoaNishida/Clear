# Clear UX Research Diagnosis

## Purpose

This document diagnoses the user problem Clear is trying to solve and the current UX gap in the Louisiana v. Callais vertical slice.

The goal is not to make complex articles merely shorter. The goal is to make them understandable, compelling, and trustworthy without turning Clear into a generic news feed or a school-like learning tool.

---

## Product Diagnosis

Complicated articles are hard to understand because they usually assume too much.

Readers often need background knowledge before the article makes sense:

- domain vocabulary
- institutional context
- timeline context
- named actors and incentives
- evidence quality
- source role
- uncertainty
- competing values
- consequences and tradeoffs

Normal news often gives the event first and leaves the prerequisites hidden. That creates a gap between seeing a headline and actually understanding what happened.

Clear's opportunity is to make the hidden prerequisites visible without making the user feel like they are studying.

---

## Research Anchors

### News avoidance is partly an understanding problem

The Reuters Institute's 2025 Digital News Report found that 40% of respondents across markets sometimes or often avoid the news, up from 29% in 2017. It also notes that people under 35 are more likely to say news is too hard to follow or understand.

Source: [Reuters Institute Digital News Report 2025](https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary)

### Avoidance has several causes

Reuters Institute research links news avoidance and low engagement to overload, anxiety, distrust, low perceived relevance, difficulty understanding or navigating news, and the feeling that news is burdensome.

Source: [People are turning away from the news](https://reutersinstitute.politics.ox.ac.uk/news/people-are-turning-away-news-heres-why-it-may-be-happening)

### Trust depends on factual clarity and visible sourcing

Pew research found that Americans strongly associate news with factual reporting and frequently distinguish facts from opinion or commentary. The same research also describes broad concern about bias and cynicism about whether any source can be fully trusted.

Source: [What News Is and Isn't According to Americans](https://www.pewresearch.org/journalism/2025/05/13/what-is-news/)

### Process transparency can help trust

Trusting News and the Center for Media Engagement found that a short box explaining how a story was reported improved perceptions of reliability and several trust attributes. For Clear, this supports source transparency cards, claim-source relationships, and "why included" explanations.

Source: [Explain your process boxes build trust](https://trustingnews.org/research-explain-process-boxes-build-trust-center-media-engagement/)

### Segmentation reduces cognitive load

Research in BMC Psychology found that breaking learning material into meaningful segments with pauses can reduce cognitive load and support comprehension and retention. For Clear, this argues for section-level reading beats, compact context pauses, and a companion that changes with the current section.

Source: [Effects of segmentation on cognitive load and reading comprehension](https://link.springer.com/article/10.1186/s40359-023-01489-5)

### Narrative can increase interest

Research on science journalism found that narrative structures can improve comprehension, general situational interest, and perceived cognitive load for non-experts, while warning that weak openings can lose readers before the narrative pays off.

Source: [Incidental Learning From Science Journalism](https://ojs.cepsj.si/index.php/cepsj/article/view/1899)

### Domain-specific uncertainty matters

WHO risk communication guidance emphasizes transparent, easy-to-understand communication that acknowledges what is known and not known. This is especially important as Clear expands into health, technology, business, climate, and other evidence-heavy domains.

Source: [WHO risk communication recommendations](https://www.ncbi.nlm.nih.gov/books/NBK540733/)

---

## Comprehension Barriers

### Missing background knowledge

Users may understand every sentence but still miss the meaning because they do not know the prerequisite concept. In Louisiana v. Callais, a user needs enough background on Section 2, racial vote dilution, racial gerrymandering, strict scrutiny, and Equal Protection before the central conflict becomes clear.

Clear should expose prerequisite knowledge before and during the article, not only after confusion has already built up.

### Vocabulary without local relevance

A definition alone is not enough. The useful question is:

> Why does this term matter in this story right now?

Inline definitions should be short, story-specific, and available at the moment of need.

### Actor ambiguity

Complex stories often involve institutions, affected groups, laws, advocates, companies, agencies, courts, researchers, or markets. Users lose the thread when those actors appear as abstractions.

Clear should turn abstractions into named actors with roles, incentives, constraints, and stakes.

### Evidence ambiguity

Users often cannot tell whether a statement is a fact, legal interpretation, prediction, source claim, expert analysis, or uncertainty. This makes complex stories feel slippery.

Clear should visibly distinguish claim types and connect major claims to sources without cluttering the reading experience.

### Timeline confusion

Readers often know the latest event but not the sequence that made it meaningful. A story can feel arbitrary if the reader cannot see the path from earlier facts to the current conflict.

Clear should use concise timelines to establish causality and sequence, not to list every procedural detail.

---

## Engagement Barriers

### The user does not feel a reason to continue

Context alone is not motivating. The reader needs a clear story promise:

> If I keep reading, I will understand the tension that makes this story matter.

The opening should create curiosity, not just summarize.

### The experience feels like homework

Cards, checks, definitions, and progress steps can accidentally create a classroom mood. Clear should feel like a useful reading companion, not a civics assignment.

Avoid:

- quiz framing
- scores as the main result
- required reflection
- dense concept grids
- instructional copy that explains how the product works
- "failed" or "wrong" states

Prefer:

- "Context you may need"
- "Worth reviewing"
- "Ready to read"
- "This is why it matters here"
- "Keep reading"

### Too many modules flatten momentum

Clear's modules are valuable, but if every module appears with equal weight, the experience can feel like a stack of obligations.

The product should choreograph modules around the article:

- context before it blocks comprehension
- definitions when a term appears
- actors when they enter the story
- source trails when a claim needs grounding
- disagreement after the reader understands the central tension
- synthesis after the reader has enough material to think

### The user expects momentum

Users are competing with entertainment, social feeds, videos, podcasts, and short explainers. Clear should not imitate those formats, but it should learn from their sense of movement.

Reading should have beats:

- hook
- tension
- context
- reveal
- consequence
- disagreement
- uncertainty
- synthesis

---

## Current UI Audit

The current Louisiana v. Callais slice already contains the right ingredients:

- staged overview
- context path
- optional context check
- readiness screen
- article reader
- inline definitions
- claim labels
- actors
- timeline
- perspectives
- counterarguments
- source transparency
- synthesis
- section-aware reading companion

The main issue is orchestration.

### Progress checklist feel

The progress navigation shows "Overview / Context / Check / Readiness / Article / Synthesis." This is clear but not emotionally motivating. It makes the experience feel like a workflow to complete rather than a story to enter.

Template implication:

- Keep progress lightweight.
- Rename stages around reader benefit where possible.
- Use progress to orient, not to dominate.

### Context cards are equally weighted

The context screen shows many concept cards with similar visual weight. This treats all background as equally urgent, even though some concepts are essential and others are supporting.

Template implication:

- Split context into "must-have before reading" and "available while reading."
- Limit the first context map to the smallest set needed to understand the central tension.
- Let optional deeper context live in the companion or expandable details.

### The article stack is too linear

The article includes the story, actors, timeline, perspectives, and sources, but much of the supporting material appears as a long stack. This can make the user feel they finished one reading task only to receive several more.

Template implication:

- Treat actors, sources, and perspectives as moments in the reading rhythm.
- Use the reading companion as the main pattern for section-specific support.
- Put full reference modules after the article, but surface their most relevant pieces during the article.

### Claim and source labels are useful but can clutter

Claim chips and source pills build trust, but too many visible labels can compete with the prose.

Template implication:

- Keep high-value claim labels visible for facts, predictions, uncertainty, and legal interpretation.
- Collapse source detail until the reader asks, unless a source is central to understanding the claim.
- Use concise source trails in the companion.

### The reading companion is the strongest direction

The section-aware companion is the clearest path toward Clear's distinctive UX. It can make the product feel like a calm expert sitting beside the article, bringing in context exactly when needed.

Template implication:

- Make the companion a first-class pattern.
- On desktop, use a sticky side companion.
- On mobile, use a bottom sheet or section drawer.
- The companion should change with the active article section.

### Debug panel is development-only

The interaction debug panel is useful for development but should never be part of user-facing UX templates.

Template implication:

- Document debug surfaces as internal-only.
- Do not include debug patterns in screen templates.

---

## UX Opportunity

Clear should become a narrative reading companion.

That means:

- The article remains the main event.
- Context is staged before it becomes a barrier.
- The companion brings in terms, actors, claims, sources, and uncertainty at the moment they matter.
- The user can go deeper without being forced deeper.
- Disagreement is structured around values, evidence, tradeoffs, and counterarguments.
- Synthesis is lightweight and optional, focused on understanding rather than ideology.

The product should help users say:

> I kept reading because each step made the next part easier to understand.

---

## Anti-Patterns

### School tool

Looks like a quiz, lesson, course, flashcard deck, or assessment.

Risk:

- Users feel judged.
- Reading becomes self-improvement homework.

Avoid with:

- low-stakes checks
- optional depth
- readiness language
- no score-first results

### Generic news app

Looks like a feed, article list, or standard article page with extra widgets.

Risk:

- Clear's differentiated value disappears.

Avoid with:

- context-first story cards
- section-aware companion
- visible claim-source relationships
- structured disagreement

### Dashboard overload

Shows too many chips, cards, tabs, panels, and metrics at once.

Risk:

- Users feel they are operating software rather than reading.

Avoid with:

- one main reading path
- progressive detail
- clear visual hierarchy
- fewer always-visible modules

### Summary-only app

Turns every complex story into a short brief.

Risk:

- Users get the illusion of understanding without the context needed to think independently.

Avoid with:

- narrative article as the core
- context path
- inline definitions
- evidence trail
- perspectives and counterarguments

---

## Success Criteria

The UX succeeds when users can:

- explain what happened
- name the central tension
- understand the prerequisite concepts
- identify the major actors
- distinguish facts, interpretations, predictions, and uncertainties
- trace major claims to sources
- explain more than one serious perspective
- name a counterargument without caricaturing it
- say what they understand better or remain unsure about

The experience succeeds emotionally when users feel:

- capable
- curious
- oriented
- respected
- not judged
- not buried under modules
