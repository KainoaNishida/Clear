import type {
  Actor,
  Claim,
  Concept,
  GlossaryTerm,
  Perspective,
  Source,
  Story,
  StorySection,
  TimelineEvent
} from "../content-model";

const storyId = "story-louisiana-v-callais";

export const louisianaCallaisConcepts = [
  {
    id: "concept-voting-rights-act",
    name: "Voting Rights Act",
    domain: "law",
    shortDefinition:
      "A federal civil-rights law that protects voters from racial discrimination in voting.",
    plainLanguageDefinition:
      "The Voting Rights Act protects the political opportunity of voters who have historically faced racial discrimination.",
    whyItMattersGenerally:
      "It is one of the main federal laws courts use when election rules or maps may weaken minority voters' political power.",
    whyItMattersHere:
      "Louisiana drew its replacement congressional map against the backdrop of a Voting Rights Act challenge to the earlier map.",
    deeperExplanation:
      "In redistricting, the Voting Rights Act can matter even when everyone is formally allowed to vote. Courts can ask whether district lines leave minority voters with less practical opportunity to elect candidates of choice.",
    example:
      "A district map may be challenged if a cohesive minority community is split across districts in a way that makes electoral success much harder.",
    commonConfusion:
      "The Act does not automatically require maximizing minority representation. Courts apply a legal test to local facts.",
    prerequisites: [],
    relatedConcepts: [
      "concept-section-2",
      "concept-racial-vote-dilution",
      "concept-majority-minority-district"
    ]
  },
  {
    id: "concept-section-2",
    name: "Section 2",
    domain: "law",
    shortDefinition:
      "The part of the Voting Rights Act that can prohibit election systems that dilute minority voting strength.",
    plainLanguageDefinition:
      "Section 2 asks whether minority voters have an equal practical chance to participate and elect preferred candidates.",
    whyItMattersGenerally:
      "It is a central tool for challenging maps that may weaken minority voters' electoral opportunity.",
    whyItMattersHere:
      "Louisiana said its replacement map responded to Section 2 concerns about Black voting power.",
    deeperExplanation:
      "Section 2 cases often examine whether minority voters are politically cohesive, whether other voters usually defeat their preferred candidates, and whether a reasonably configured district could improve electoral opportunity.",
    example:
      "A court may consider whether a second compact district could give Black voters a fair chance to elect candidates of choice.",
    commonConfusion:
      "Section 2 does not guarantee proportional representation. It focuses on equal political opportunity under the totality of circumstances.",
    prerequisites: ["concept-voting-rights-act"],
    relatedConcepts: [
      "concept-voting-rights-act",
      "concept-racial-vote-dilution",
      "concept-racially-polarized-voting"
    ]
  },
  {
    id: "concept-majority-minority-district",
    name: "Majority-minority district",
    domain: "elections",
    shortDefinition:
      "A district where a racial or ethnic minority group makes up most of the voting-age population.",
    plainLanguageDefinition:
      "It is a district where voters from a protected minority group are numerous enough to have a stronger chance to elect candidates they prefer.",
    whyItMattersGenerally:
      "These districts can be relevant when courts evaluate minority voting opportunity.",
    whyItMattersHere:
      "The dispute centers partly on whether Louisiana needed a second district where Black voters had a realistic opportunity to elect preferred candidates.",
    deeperExplanation:
      "A majority-minority district can matter when voting is racially polarized, but it is not automatically required or automatically lawful. Courts still examine geography, compactness, political behavior, and why the lines were drawn.",
    example:
      "Louisiana's original post-census map had one majority-Black congressional district out of six.",
    commonConfusion:
      "A majority-minority district is not the same thing as a guaranteed outcome for one party or candidate.",
    prerequisites: ["concept-redistricting"],
    relatedConcepts: [
      "concept-section-2",
      "concept-racial-vote-dilution",
      "concept-racially-polarized-voting"
    ]
  },
  {
    id: "concept-racial-gerrymandering",
    name: "Racial gerrymandering",
    domain: "law",
    shortDefinition:
      "A constitutional claim that race predominated over traditional districting principles.",
    plainLanguageDefinition:
      "It means challengers believe race drove the map lines too strongly.",
    whyItMattersGenerally:
      "The Constitution limits government decisions that classify people by race.",
    whyItMattersHere:
      "The Callais challengers argue Louisiana's replacement map relied too heavily on race.",
    deeperExplanation:
      "Race can be considered in some voting-rights contexts, but if race becomes the overriding reason for district lines, courts apply strict scrutiny.",
    example:
      "A district that connects distant communities mainly to reach a racial target can raise racial-gerrymandering concerns.",
    commonConfusion:
      "This is different from partisan gerrymandering. The question here is whether race, not party advantage, predominated.",
    prerequisites: ["concept-redistricting", "concept-equal-protection-clause"],
    relatedConcepts: [
      "concept-equal-protection-clause",
      "concept-strict-scrutiny",
      "concept-traditional-districting-principles"
    ]
  },
  {
    id: "concept-racial-vote-dilution",
    name: "Racial vote dilution",
    domain: "elections",
    shortDefinition:
      "A map weakens a racial minority group's electoral power even though each person still casts one ballot.",
    plainLanguageDefinition:
      "Vote dilution is about whether district lines make a community's votes less effective in practice.",
    whyItMattersGenerally:
      "It explains why equal access to the ballot is not always the whole voting-rights question.",
    whyItMattersHere:
      "The first challenge argued Louisiana's earlier map left Black voters with too little opportunity to elect preferred candidates.",
    deeperExplanation:
      "Racial vote dilution can happen when a minority community is cracked across districts, packed into too few districts, or otherwise arranged in a way that weakens electoral opportunity.",
    example:
      "If a compact group of voters is split across several districts, they may lose in each one even though they could elect a candidate together.",
    commonConfusion:
      "Vote dilution is not about being denied the right to cast a ballot. It is about the practical power of that ballot under a map.",
    prerequisites: ["concept-voting-rights-act", "concept-redistricting"],
    relatedConcepts: [
      "concept-section-2",
      "concept-majority-minority-district",
      "concept-racially-polarized-voting"
    ]
  },
  {
    id: "concept-equal-protection-clause",
    name: "Equal Protection Clause",
    domain: "law",
    shortDefinition:
      "The constitutional principle limiting how government may treat people differently by race.",
    plainLanguageDefinition:
      "Equal protection requires courts to closely examine government decisions that sort or burden people by race.",
    whyItMattersGenerally:
      "It is one of the Constitution's main limits on race-based government action.",
    whyItMattersHere:
      "It is the constitutional counterweight to Louisiana's voting-rights compliance argument.",
    deeperExplanation:
      "Equal protection does not require mapmakers to pretend race never matters, but it does require strong justification when race becomes central to a government decision.",
    example:
      "A state may need to justify a map if it subordinates compactness, boundaries, or communities mainly to sort voters by race.",
    commonConfusion:
      "Equal protection does not ban every race-aware decision. It limits race-driven decisions.",
    prerequisites: [],
    relatedConcepts: [
      "concept-racial-gerrymandering",
      "concept-strict-scrutiny"
    ]
  },
  {
    id: "concept-strict-scrutiny",
    name: "Strict scrutiny",
    domain: "law",
    shortDefinition:
      "The demanding constitutional review used when government action relies heavily on race.",
    plainLanguageDefinition:
      "The government must show a very strong reason and a carefully limited response.",
    whyItMattersGenerally:
      "It is the legal test courts use for some of the most sensitive constitutional questions.",
    whyItMattersHere:
      "If race predominated in Louisiana's replacement map, the state must justify the map under strict scrutiny.",
    deeperExplanation:
      "Strict scrutiny asks whether the government had a compelling interest and whether its action was narrowly tailored to that interest.",
    example:
      "A state cannot simply say it wanted to hit a racial percentage. It must connect race-conscious choices to a specific legal need.",
    commonConfusion:
      "Strict scrutiny is demanding, but not every case using it has the same outcome.",
    prerequisites: ["concept-equal-protection-clause"],
    relatedConcepts: [
      "concept-racial-gerrymandering",
      "concept-narrowly-tailored",
      "concept-compelling-interest"
    ]
  },
  {
    id: "concept-redistricting",
    name: "Redistricting",
    domain: "elections",
    shortDefinition:
      "The process of redrawing electoral district boundaries after population changes.",
    plainLanguageDefinition:
      "States redraw district lines so each district has roughly equal population and fits legal requirements.",
    whyItMattersGenerally:
      "District lines shape representation, political opportunity, and who votes together.",
    whyItMattersHere:
      "Louisiana v. Callais began with the congressional maps Louisiana drew after the 2020 Census.",
    deeperExplanation:
      "Redistricting involves population equality, geography, communities of interest, political boundaries, partisan realities, and voting-rights law.",
    example:
      "After each census, states use new population numbers to redraw congressional districts.",
    commonConfusion:
      "Redistricting is not only about party advantage. It can also raise racial representation and constitutional questions.",
    prerequisites: [],
    relatedConcepts: [
      "concept-traditional-districting-principles",
      "concept-majority-minority-district"
    ]
  },
  {
    id: "concept-compelling-interest",
    name: "Compelling interest",
    domain: "law",
    shortDefinition:
      "A very strong government reason that may justify an otherwise constitutionally sensitive action.",
    plainLanguageDefinition:
      "It is the kind of unusually important reason the government must show under strict scrutiny.",
    whyItMattersGenerally:
      "It is one half of the strict-scrutiny test.",
    whyItMattersHere:
      "Louisiana may point to Voting Rights Act compliance as the strong reason for considering race.",
    deeperExplanation:
      "A compelling interest must be specific and weighty. Courts then ask whether the government's action was carefully fitted to that interest.",
    example:
      "A state might argue that remedying a proven Voting Rights Act violation is a compelling interest.",
    commonConfusion:
      "A compelling interest is not just any policy preference or general goal.",
    prerequisites: ["concept-strict-scrutiny"],
    relatedConcepts: ["concept-narrowly-tailored", "concept-section-2"]
  },
  {
    id: "concept-narrowly-tailored",
    name: "Narrowly tailored",
    domain: "law",
    shortDefinition:
      "A requirement that a government action fit its strong reason closely and not use race more broadly than needed.",
    plainLanguageDefinition:
      "Even with a strong reason, the government must choose a careful and limited response.",
    whyItMattersGenerally:
      "It is the second half of strict scrutiny.",
    whyItMattersHere:
      "The Court may ask whether Louisiana's map used race only as much as needed to address a specific voting-rights concern.",
    deeperExplanation:
      "In redistricting, narrow tailoring can require evidence that a race-conscious remedy actually responds to a likely legal violation and respects other mapmaking principles where possible.",
    example:
      "A map designed around a rough racial target without careful connection to the legal problem may be vulnerable.",
    commonConfusion:
      "Narrow tailoring does not mean the government action must be perfect. It means the fit must be careful and justified.",
    prerequisites: ["concept-strict-scrutiny"],
    relatedConcepts: ["concept-compelling-interest", "concept-racial-gerrymandering"]
  },
  {
    id: "concept-racially-polarized-voting",
    name: "Racially polarized voting",
    domain: "elections",
    shortDefinition:
      "A pattern where voters of different racial groups tend to prefer different candidates.",
    plainLanguageDefinition:
      "It describes voting patterns that can affect whether a minority community can elect preferred candidates.",
    whyItMattersGenerally:
      "It is often important in Voting Rights Act cases about electoral opportunity.",
    whyItMattersHere:
      "Section 2 analysis can depend on whether Black voters are politically cohesive and whether other voters usually defeat their preferred candidates.",
    deeperExplanation:
      "Racially polarized voting does not mean every voter in a racial group votes the same way. It means voting patterns are sufficiently correlated with race to matter legally.",
    example:
      "If Black voters generally prefer one candidate and the surrounding majority usually defeats that candidate, courts may consider that pattern.",
    commonConfusion:
      "It is a voting-pattern concept, not a claim about why any individual voter made a choice.",
    prerequisites: ["concept-section-2"],
    relatedConcepts: [
      "concept-racial-vote-dilution",
      "concept-majority-minority-district"
    ]
  },
  {
    id: "concept-traditional-districting-principles",
    name: "Traditional districting principles",
    domain: "elections",
    shortDefinition:
      "Mapmaking considerations like compactness, contiguity, communities of interest, and respect for boundaries.",
    plainLanguageDefinition:
      "These are ordinary guideposts mapmakers use when drawing districts.",
    whyItMattersGenerally:
      "They help courts decide whether a map can be explained by normal mapmaking choices.",
    whyItMattersHere:
      "They help test whether race drove Louisiana's replacement map more than ordinary redistricting principles did.",
    deeperExplanation:
      "Traditional districting principles are guideposts, not a fixed checklist. Courts compare them with evidence about what actually drove the lines.",
    example:
      "Keeping a district contiguous and reasonably compact are two common principles courts look for.",
    commonConfusion:
      "A state can name traditional principles and still lose if the facts show race actually predominated.",
    prerequisites: ["concept-redistricting"],
    relatedConcepts: [
      "concept-racial-gerrymandering",
      "concept-equal-protection-clause"
    ]
  }
] satisfies Concept[];

const glossaryTerms = [
  {
    id: "glossary-voting-rights-act",
    label: "Voting Rights Act",
    aliases: ["VRA"],
    shortDefinition:
      "A federal law that protects voters from racial discrimination in voting.",
    whyItMattersHere:
      "Louisiana's replacement map was drawn after courts considered whether the earlier map violated this law.",
    relatedConceptId: "concept-voting-rights-act",
    displayMode: "popover"
  },
  {
    id: "glossary-section-2",
    label: "Section 2",
    aliases: ["Section 2 of the Voting Rights Act"],
    shortDefinition:
      "The part of the Voting Rights Act that can prohibit maps that dilute minority voting strength.",
    whyItMattersHere:
      "It is the voting-rights rule Louisiana said it was trying to satisfy.",
    relatedConceptId: "concept-section-2",
    displayMode: "popover"
  },
  {
    id: "glossary-racial-gerrymandering",
    label: "Racial gerrymandering",
    aliases: ["race-based gerrymandering"],
    shortDefinition:
      "A constitutional claim that race predominated over traditional districting principles.",
    whyItMattersHere:
      "The Callais challengers argue the replacement map crossed this constitutional line.",
    relatedConceptId: "concept-racial-gerrymandering",
    displayMode: "popover"
  },
  {
    id: "glossary-vote-dilution",
    label: "Racial vote dilution",
    aliases: ["vote dilution"],
    shortDefinition:
      "A map weakens a racial minority group's political power even though each person can still vote.",
    whyItMattersHere:
      "The first challenge argued Louisiana's map diluted Black voting power.",
    relatedConceptId: "concept-racial-vote-dilution",
    displayMode: "popover"
  },
  {
    id: "glossary-majority-minority-district",
    label: "Majority-minority district",
    aliases: ["majority-Black district", "opportunity district"],
    shortDefinition:
      "A district where a racial or ethnic minority group makes up most of the voting-age population.",
    whyItMattersHere:
      "The dispute centers on whether Louisiana needed a second district where Black voters had a realistic chance to elect preferred candidates.",
    relatedConceptId: "concept-majority-minority-district",
    displayMode: "popover"
  },
  {
    id: "glossary-equal-protection-clause",
    label: "Equal Protection Clause",
    aliases: ["equal protection"],
    shortDefinition:
      "A constitutional principle limiting how government may treat people differently by race.",
    whyItMattersHere:
      "It is the constitutional limit the Court must weigh against voting-rights compliance.",
    relatedConceptId: "concept-equal-protection-clause",
    displayMode: "popover"
  },
  {
    id: "glossary-strict-scrutiny",
    label: "Strict scrutiny",
    aliases: [],
    shortDefinition:
      "Demanding constitutional review for government action that relies heavily on race.",
    whyItMattersHere:
      "If race predominated in Louisiana's replacement map, the state must justify that choice under this standard.",
    relatedConceptId: "concept-strict-scrutiny",
    displayMode: "popover"
  },
  {
    id: "glossary-compelling-interest",
    label: "Compelling interest",
    aliases: [],
    shortDefinition:
      "A very strong government reason that can satisfy part of strict scrutiny.",
    whyItMattersHere:
      "Voting Rights Act compliance may be offered as the strong reason for considering race.",
    relatedConceptId: "concept-compelling-interest",
    displayMode: "popover"
  },
  {
    id: "glossary-narrowly-tailored",
    label: "Narrowly tailored",
    aliases: ["narrow tailoring"],
    shortDefinition:
      "A requirement that a government action fit its strong reason carefully and not go broader than needed.",
    whyItMattersHere:
      "The Court may ask whether the replacement map used race only as much as necessary.",
    relatedConceptId: "concept-narrowly-tailored",
    displayMode: "popover"
  },
  {
    id: "glossary-racially-polarized-voting",
    label: "Racially polarized voting",
    aliases: [],
    shortDefinition:
      "A pattern where voters of different racial groups tend to prefer different candidates.",
    whyItMattersHere:
      "It can matter when courts assess whether Black voters have an equal opportunity to elect preferred candidates.",
    relatedConceptId: "concept-racially-polarized-voting",
    displayMode: "popover"
  },
  {
    id: "glossary-redistricting",
    label: "Redistricting",
    aliases: [],
    shortDefinition:
      "The process of redrawing electoral district boundaries after population changes.",
    whyItMattersHere:
      "The dispute comes from Louisiana's congressional redistricting after the 2020 Census.",
    relatedConceptId: "concept-redistricting",
    displayMode: "popover"
  }
] satisfies GlossaryTerm[];

const sources = [
  {
    id: "source-supreme-court-case-materials",
    title: "Supreme Court case materials for Louisiana v. Callais",
    publisher: "Supreme Court of the United States",
    sourceType: "primary",
    datePublished: "2026-04-29",
    url: "https://www.supremecourt.gov/docket/docketfiles/html/public/24-109.html",
    claimsSupported: [
      "claim-core-conflict",
      "claim-supreme-court-review",
      "claim-uncertainty"
    ],
    perspectiveOrRole:
      "Primary court materials defining the case posture and legal questions.",
    whyIncluded:
      "Primary court materials are the best anchor for what the case asks the Court to decide.",
    limitations:
      "Court materials explain legal arguments and posture, but not every practical consequence of the ruling."
  },
  {
    id: "source-louisiana-redistricting-materials",
    title: "Louisiana redistricting materials",
    publisher: "State of Louisiana",
    sourceType: "government",
    url: "https://redist.legis.la.gov/",
    claimsSupported: [
      "claim-original-map",
      "claim-replacement-map"
    ],
    perspectiveOrRole:
      "Government materials describing maps and legislative district choices.",
    whyIncluded:
      "The map dispute depends on what Louisiana drew and how the replacement district was configured.",
    limitations:
      "State materials may explain official choices but do not resolve whether those choices satisfy federal law."
  },
  {
    id: "source-voting-rights-act",
    title: "Voting Rights Act of 1965, Section 2",
    publisher: "United States Congress",
    sourceType: "statute",
    url: "https://www.law.cornell.edu/uscode/text/52/10301",
    claimsSupported: [
      "claim-section-2-background",
      "claim-vote-dilution-background"
    ],
    perspectiveOrRole:
      "Federal statutory basis for vote-dilution claims.",
    whyIncluded:
      "Section 2 is the legal rule behind the voting-rights side of the dispute.",
    limitations:
      "The statute provides the rule, but courts determine how it applies to specific maps."
  },
  {
    id: "source-lower-court-record",
    title: "Lower-court opinions and record",
    publisher: "Federal courts",
    sourceType: "court_opinion",
    datePublished: "2024-04-30",
    url: "https://www.supremecourt.gov/docket/docketfiles/html/public/24-109.html",
    claimsSupported: [
      "claim-original-map",
      "claim-replacement-map",
      "claim-racial-gerrymandering-challenge"
    ],
    perspectiveOrRole:
      "Procedural history and reasoning before Supreme Court review.",
    whyIncluded:
      "The case reached the Supreme Court through lower-court rulings about vote dilution and racial gerrymandering.",
    limitations:
      "Lower-court reasoning may be affirmed, narrowed, or rejected on review."
  },
  {
    id: "source-legal-analysis-background",
    title: "Voting-rights and redistricting legal analysis",
    publisher: "SCOTUSblog and Legal Information Institute",
    sourceType: "legal_analysis",
    datePublished: "2026-04-29",
    url: "https://www.scotusblog.com/cases/louisiana-v-callais/",
    claimsSupported: [
      "claim-equal-protection-background",
      "claim-section-2-background",
      "claim-impact-prediction"
    ],
    perspectiveOrRole:
      "Background explanation for legal doctrine and possible implications.",
    whyIncluded:
      "Legal analysis helps explain how Section 2, equal protection, and strict scrutiny fit together.",
    limitations:
      "Analysis can clarify doctrine and likely stakes, but predictions are not established facts."
  }
] satisfies Source[];

const claims = [
  {
    id: "claim-original-map",
    storyId,
    claimText:
      "After the 2020 Census, Louisiana adopted a congressional map with one majority-Black district out of six.",
    claimType: "factual",
    confidenceLevel: "high",
    sourceIds: [
      "source-louisiana-redistricting-materials",
      "source-lower-court-record"
    ],
    appearsInSectionIds: ["section-what-happened", "section-how-we-got-here"]
  },
  {
    id: "claim-section-2-background",
    storyId,
    claimText:
      "Section 2 of the Voting Rights Act can prohibit district maps that dilute minority voters' opportunity to elect preferred candidates.",
    claimType: "legal_interpretation",
    confidenceLevel: "high",
    sourceIds: ["source-voting-rights-act", "source-legal-analysis-background"],
    appearsInSectionIds: ["section-how-we-got-here", "section-legal-conflict"]
  },
  {
    id: "claim-vote-dilution-background",
    storyId,
    claimText:
      "A vote-dilution claim can focus on practical electoral power, not just whether each voter can cast a ballot.",
    claimType: "legal_interpretation",
    confidenceLevel: "high",
    sourceIds: ["source-voting-rights-act"],
    appearsInSectionIds: ["section-why-it-matters", "section-how-we-got-here"]
  },
  {
    id: "claim-replacement-map",
    storyId,
    claimText:
      "Louisiana later drew a replacement congressional map with a second majority-Black district.",
    claimType: "factual",
    confidenceLevel: "high",
    sourceIds: [
      "source-louisiana-redistricting-materials",
      "source-lower-court-record"
    ],
    appearsInSectionIds: ["section-what-happened", "section-how-we-got-here"]
  },
  {
    id: "claim-racial-gerrymandering-challenge",
    storyId,
    claimText:
      "The replacement map was challenged on the ground that race predominated in drawing district lines.",
    claimType: "factual",
    confidenceLevel: "high",
    sourceIds: ["source-lower-court-record"],
    appearsInSectionIds: ["section-legal-conflict"]
  },
  {
    id: "claim-equal-protection-background",
    storyId,
    claimText:
      "When race predominates in a districting decision, courts evaluate whether the state can satisfy strict scrutiny.",
    claimType: "legal_interpretation",
    confidenceLevel: "high",
    sourceIds: ["source-legal-analysis-background"],
    appearsInSectionIds: ["section-legal-conflict", "section-court-said"]
  },
  {
    id: "claim-core-conflict",
    storyId,
    claimText:
      "The central conflict is how states can address possible minority vote dilution without making race the overriding basis for district lines.",
    claimType: "perspective_summary",
    confidenceLevel: "high",
    sourceIds: [
      "source-supreme-court-case-materials",
      "source-legal-analysis-background"
    ],
    appearsInSectionIds: ["section-what-happened", "section-why-people-disagree"]
  },
  {
    id: "claim-supreme-court-review",
    storyId,
    claimText:
      "The Supreme Court's handling of the case can clarify how Voting Rights Act compliance and equal protection limits fit together.",
    claimType: "legal_interpretation",
    confidenceLevel: "medium",
    sourceIds: [
      "source-supreme-court-case-materials",
      "source-legal-analysis-background"
    ],
    appearsInSectionIds: ["section-court-said"]
  },
  {
    id: "claim-impact-prediction",
    storyId,
    claimText:
      "The decision could affect how states draw maps when race, geography, party preference, and representation overlap.",
    claimType: "impact_prediction",
    confidenceLevel: "medium",
    sourceIds: ["source-legal-analysis-background"],
    appearsInSectionIds: ["section-what-this-could-affect-next"]
  },
  {
    id: "claim-uncertainty",
    storyId,
    claimText:
      "The practical reach of the case depends on how broadly courts and mapmakers read the Supreme Court's reasoning.",
    claimType: "uncertainty",
    confidenceLevel: "medium",
    sourceIds: ["source-supreme-court-case-materials"],
    appearsInSectionIds: ["section-what-remains-uncertain"]
  }
] satisfies Claim[];

const actors = [
  {
    id: "actor-supreme-court",
    name: "Supreme Court of the United States",
    type: "court",
    shortDescription:
      "The Court reviewing how voting-rights duties and constitutional race limits fit together.",
    roleInStory:
      "It decides the legal boundary between Section 2 compliance and racial-gerrymandering limits.",
    positionSummary:
      "The Court is not a party; it evaluates the competing legal arguments.",
    whyItMatters:
      "Its reasoning can shape how future redistricting cases are judged.",
    relatedSourceIds: ["source-supreme-court-case-materials"]
  },
  {
    id: "actor-louisiana-legislature",
    name: "Louisiana Legislature",
    type: "state_government",
    shortDescription:
      "The state body responsible for drawing Louisiana's congressional districts.",
    roleInStory:
      "It adopted the original map and later the replacement map at the center of the dispute.",
    positionSummary:
      "Louisiana argues it had to respond to Voting Rights Act concerns while drawing a lawful map.",
    whyItMatters:
      "The state's choices show the tension between fixing vote dilution and avoiding race-dominant districting.",
    relatedSourceIds: ["source-louisiana-redistricting-materials"]
  },
  {
    id: "actor-black-voters-louisiana",
    name: "Black voters in Louisiana",
    type: "affected_group",
    shortDescription:
      "Voters whose electoral opportunity is central to the Section 2 dispute.",
    roleInStory:
      "Their ability to elect preferred candidates is the practical voting-rights issue behind the case.",
    positionSummary:
      "The story concerns whether district lines dilute or protect Black voting power.",
    whyItMatters:
      "Clear cannot explain the case only as an abstract fight over maps; affected voters are central.",
    relatedSourceIds: ["source-voting-rights-act", "source-lower-court-record"]
  },
  {
    id: "actor-callais-challengers",
    name: "Callais challengers",
    type: "plaintiff",
    shortDescription:
      "Voters challenging the replacement map as an unconstitutional racial gerrymander.",
    roleInStory:
      "They argue the replacement district used race too heavily.",
    positionSummary:
      "They emphasize equal protection limits on race-based government action.",
    whyItMatters:
      "Their challenge creates the constitutional side of the case.",
    relatedSourceIds: ["source-lower-court-record"]
  },
  {
    id: "actor-voting-rights-plaintiffs",
    name: "Voting-rights plaintiffs and advocates",
    type: "advocacy_group",
    shortDescription:
      "Groups and voters who challenged the earlier map as diluting Black voting power.",
    roleInStory:
      "They supply the Section 2 side of the legal background.",
    positionSummary:
      "They argue that minority voters need meaningful electoral opportunity, not just formal access to the ballot.",
    whyItMatters:
      "Their argument explains why race-conscious remedies can arise in redistricting at all.",
    relatedSourceIds: ["source-voting-rights-act", "source-lower-court-record"]
  },
  {
    id: "actor-voting-rights-act",
    name: "Voting Rights Act",
    type: "law",
    shortDescription:
      "The federal civil-rights law behind the vote-dilution argument.",
    roleInStory:
      "Section 2 frames the legal concern that the original map may have diluted Black voting power.",
    positionSummary:
      "The law protects equal political opportunity; it is not a person or party.",
    whyItMatters:
      "It explains why Louisiana said it needed to consider race-conscious districting.",
    relatedSourceIds: ["source-voting-rights-act"]
  },
  {
    id: "actor-equal-protection-clause",
    name: "Equal Protection Clause",
    type: "law",
    shortDescription:
      "The constitutional principle limiting race-based government action.",
    roleInStory:
      "It frames the racial-gerrymandering challenge to the replacement map.",
    positionSummary:
      "The constitutional doctrine requires strong justification when race predominates.",
    whyItMatters:
      "It is the counterweight to the Voting Rights Act compliance argument.",
    relatedSourceIds: ["source-legal-analysis-background"]
  }
] satisfies Actor[];

const timeline = [
  {
    id: "timeline-2020-census",
    storyId,
    date: "2020",
    displayDate: "2020 Census",
    title: "New census numbers trigger redistricting.",
    description:
      "States receive new population data and redraw congressional districts.",
    significance:
      "The dispute starts because Louisiana must redraw its congressional map after population changes.",
    relatedActorIds: ["actor-louisiana-legislature"]
  },
  {
    id: "timeline-original-map",
    storyId,
    date: "2022",
    displayDate: "Original post-census map",
    title: "Louisiana adopts a map with one majority-Black district.",
    description:
      "The state adopts a congressional plan with one majority-Black district out of six.",
    significance:
      "This becomes the map challenged under Section 2 of the Voting Rights Act.",
    relatedActorIds: [
      "actor-louisiana-legislature",
      "actor-black-voters-louisiana"
    ],
    relatedSourceIds: ["source-louisiana-redistricting-materials"]
  },
  {
    id: "timeline-section-2-challenge",
    storyId,
    displayDate: "Voting-rights challenge",
    title: "Plaintiffs challenge the map under Section 2.",
    description:
      "Voting-rights plaintiffs argue the map dilutes Black voting power.",
    significance:
      "This introduces the argument that Louisiana may need another district where Black voters can elect preferred candidates.",
    relatedActorIds: [
      "actor-voting-rights-plaintiffs",
      "actor-voting-rights-act"
    ],
    relatedSourceIds: ["source-voting-rights-act", "source-lower-court-record"]
  },
  {
    id: "timeline-vote-dilution-concern",
    storyId,
    displayDate: "Lower-court review",
    title: "Courts consider vote-dilution concerns.",
    description:
      "Lower-court proceedings focus on whether the original map may weaken Black voters' electoral opportunity.",
    significance:
      "The Voting Rights Act issue creates pressure for a replacement map.",
    relatedActorIds: ["actor-black-voters-louisiana"],
    relatedSourceIds: ["source-lower-court-record"]
  },
  {
    id: "timeline-replacement-map",
    storyId,
    displayDate: "Replacement map",
    title: "Louisiana creates a new map with another majority-Black district.",
    description:
      "The state draws a replacement congressional map intended to respond to the voting-rights concern.",
    significance:
      "The attempted remedy becomes the object of a new constitutional challenge.",
    relatedActorIds: ["actor-louisiana-legislature"],
    relatedSourceIds: ["source-louisiana-redistricting-materials"]
  },
  {
    id: "timeline-racial-gerrymandering-challenge",
    storyId,
    displayDate: "New constitutional challenge",
    title: "The replacement map is challenged as a racial gerrymander.",
    description:
      "The Callais challengers argue race predominated in the new district's design.",
    significance:
      "The case shifts from only a Voting Rights Act problem to a conflict with equal protection limits.",
    relatedActorIds: [
      "actor-callais-challengers",
      "actor-equal-protection-clause"
    ],
    relatedSourceIds: ["source-lower-court-record"]
  },
  {
    id: "timeline-supreme-court-review",
    storyId,
    date: "2025-10-15",
    displayDate: "Oct. 15, 2025",
    title: "The Supreme Court hears reargument.",
    description:
      "After an earlier argument and supplemental briefing, the Court hears reargument on the constitutional question.",
    significance:
      "The case can clarify the boundary between Section 2 compliance and equal protection.",
    relatedActorIds: ["actor-supreme-court"],
    relatedSourceIds: ["source-supreme-court-case-materials"]
  },
  {
    id: "timeline-legal-landscape",
    storyId,
    date: "2026-04-29",
    displayDate: "Apr. 29, 2026",
    title: "Justice Alito writes the Court's decision.",
    description:
      "The Court affirms and remands, with Justice Kagan dissenting joined by Justices Sotomayor and Jackson.",
    significance:
      "The practical effect may reach beyond Louisiana to future redistricting fights.",
    relatedActorIds: ["actor-supreme-court", "actor-louisiana-legislature"],
    relatedSourceIds: [
      "source-supreme-court-case-materials",
      "source-legal-analysis-background"
    ]
  },
  {
    id: "timeline-judgment-order",
    storyId,
    date: "2026-05-04",
    displayDate: "May 4, 2026",
    title: "The Court agrees to issue judgment immediately.",
    description:
      "The Court grants an application to issue the judgment forthwith, while Justice Jackson dissents and points to Louisiana election timing.",
    significance:
      "This shows why procedural timing mattered after the merits decision, including ongoing election administration concerns.",
    relatedActorIds: ["actor-supreme-court", "actor-louisiana-legislature"],
    relatedSourceIds: ["source-supreme-court-case-materials"]
  }
] satisfies TimelineEvent[];

const sections = [
  {
    id: "section-what-happened",
    storyId,
    heading: "What happened",
    sectionType: "summary",
    order: 1,
    body: [
      {
        id: "segment-what-happened-1",
        text:
          "Louisiana redrew its congressional districts after the 2020 Census and adopted a map with one ",
        claimId: "claim-original-map"
      },
      {
        id: "segment-what-happened-2",
        text: "majority-Black district",
        glossaryTermId: "glossary-majority-minority-district",
        conceptId: "concept-majority-minority-district",
        claimId: "claim-original-map"
      },
      {
        id: "segment-what-happened-3",
        text:
          " out of six. Voting-rights plaintiffs argued that the map diluted Black voting power, and Louisiana later drew a replacement map with a second such district.",
        claimId: "claim-replacement-map"
      },
      {
        id: "segment-what-happened-4",
        text:
          " A different group then challenged the replacement map, arguing that race drove the new district too strongly.",
        claimId: "claim-racial-gerrymandering-challenge"
      }
    ],
    keyTakeaway:
      "The same replacement map can be described as a voting-rights remedy and as a constitutional problem.",
    relatedConceptIds: [
      "concept-redistricting",
      "concept-racial-vote-dilution",
      "concept-racial-gerrymandering"
    ],
    relatedActorIds: [
      "actor-louisiana-legislature",
      "actor-voting-rights-plaintiffs",
      "actor-callais-challengers"
    ],
    relatedSourceIds: [
      "source-louisiana-redistricting-materials",
      "source-lower-court-record"
    ],
    relatedClaimIds: [
      "claim-original-map",
      "claim-replacement-map",
      "claim-racial-gerrymandering-challenge"
    ]
  },
  {
    id: "section-why-it-matters",
    storyId,
    heading: "Why it matters",
    sectionType: "why_it_matters",
    order: 2,
    body: [
      {
        id: "segment-why-matters-1",
        text:
          "The case matters because it sits between two serious legal duties: protecting minority voters from ",
        claimId: "claim-vote-dilution-background"
      },
      {
        id: "segment-why-matters-2",
        text: "racial vote dilution",
        glossaryTermId: "glossary-vote-dilution",
        conceptId: "concept-racial-vote-dilution",
        claimId: "claim-vote-dilution-background"
      },
      {
        id: "segment-why-matters-3",
        text:
          " and limiting government decisions that rely too heavily on race.",
        claimId: "claim-core-conflict"
      }
    ],
    keyTakeaway:
      "The dispute is not just about one district; it is about how states navigate competing legal commands.",
    relatedConceptIds: [
      "concept-voting-rights-act",
      "concept-equal-protection-clause"
    ],
    relatedActorIds: [
      "actor-black-voters-louisiana",
      "actor-equal-protection-clause"
    ],
    relatedSourceIds: [
      "source-voting-rights-act",
      "source-legal-analysis-background"
    ],
    relatedClaimIds: [
      "claim-vote-dilution-background",
      "claim-core-conflict"
    ]
  },
  {
    id: "section-how-we-got-here",
    storyId,
    heading: "How we got here",
    sectionType: "timeline_context",
    order: 3,
    body: [
      {
        id: "segment-how-here-1",
        text:
          "The first legal fight focused on whether Louisiana's original map violated ",
        claimId: "claim-section-2-background"
      },
      {
        id: "segment-how-here-2",
        text: "Section 2",
        glossaryTermId: "glossary-section-2",
        conceptId: "concept-section-2",
        claimId: "claim-section-2-background"
      },
      {
        id: "segment-how-here-3",
        text:
          " by leaving Black voters with too little practical opportunity to elect preferred candidates.",
        claimId: "claim-vote-dilution-background"
      },
      {
        id: "segment-how-here-4",
        text:
          " The replacement map was Louisiana's answer to that concern, but it triggered a different constitutional objection.",
        claimId: "claim-replacement-map"
      }
    ],
    keyTakeaway:
      "The case developed in stages: first a vote-dilution challenge, then a racial-gerrymandering challenge.",
    relatedConceptIds: [
      "concept-section-2",
      "concept-racial-vote-dilution",
      "concept-redistricting"
    ],
    relatedActorIds: [
      "actor-voting-rights-plaintiffs",
      "actor-louisiana-legislature"
    ],
    relatedSourceIds: [
      "source-voting-rights-act",
      "source-lower-court-record"
    ],
    relatedClaimIds: [
      "claim-section-2-background",
      "claim-vote-dilution-background",
      "claim-replacement-map"
    ]
  },
  {
    id: "section-legal-conflict",
    storyId,
    heading: "The legal conflict",
    sectionType: "legal_conflict",
    order: 4,
    body: [
      {
        id: "segment-legal-conflict-1",
        text:
          "The constitutional challenge asks whether the replacement map became a ",
        claimId: "claim-racial-gerrymandering-challenge"
      },
      {
        id: "segment-legal-conflict-2",
        text: "racial gerrymander",
        glossaryTermId: "glossary-racial-gerrymandering",
        conceptId: "concept-racial-gerrymandering",
        claimId: "claim-racial-gerrymandering-challenge"
      },
      {
        id: "segment-legal-conflict-3",
        text:
          ". If race predominated, Louisiana must satisfy ",
        claimId: "claim-equal-protection-background"
      },
      {
        id: "segment-legal-conflict-4",
        text: "strict scrutiny",
        glossaryTermId: "glossary-strict-scrutiny",
        conceptId: "concept-strict-scrutiny",
        claimId: "claim-equal-protection-background"
      },
      {
        id: "segment-legal-conflict-5",
        text:
          ", including a compelling interest and a narrowly tailored response.",
        claimId: "claim-equal-protection-background"
      }
    ],
    keyTakeaway:
      "The hard legal question is not whether race can ever matter, but when race has done too much work.",
    relatedConceptIds: [
      "concept-racial-gerrymandering",
      "concept-equal-protection-clause",
      "concept-strict-scrutiny",
      "concept-compelling-interest",
      "concept-narrowly-tailored"
    ],
    relatedActorIds: [
      "actor-callais-challengers",
      "actor-equal-protection-clause"
    ],
    relatedSourceIds: [
      "source-lower-court-record",
      "source-legal-analysis-background"
    ],
    relatedClaimIds: [
      "claim-racial-gerrymandering-challenge",
      "claim-equal-protection-background"
    ]
  },
  {
    id: "section-court-said",
    storyId,
    heading: "What the Court said",
    sectionType: "decision",
    order: 5,
    body: [
      {
        id: "segment-court-said-1",
        text:
          "The Supreme Court's role is to explain how states can respond to potential ",
        claimId: "claim-supreme-court-review"
      },
      {
        id: "segment-court-said-2",
        text: "Voting Rights Act",
        glossaryTermId: "glossary-voting-rights-act",
        conceptId: "concept-voting-rights-act",
        claimId: "claim-section-2-background"
      },
      {
        id: "segment-court-said-3",
        text:
          " violations without letting race become the controlling explanation for district lines.",
        claimId: "claim-core-conflict"
      }
    ],
    keyTakeaway:
      "The decision is important because it can set instructions for future race-conscious districting remedies.",
    relatedConceptIds: [
      "concept-voting-rights-act",
      "concept-equal-protection-clause",
      "concept-strict-scrutiny"
    ],
    relatedActorIds: ["actor-supreme-court"],
    relatedSourceIds: [
      "source-supreme-court-case-materials",
      "source-legal-analysis-background"
    ],
    relatedClaimIds: [
      "claim-supreme-court-review",
      "claim-core-conflict"
    ]
  },
  {
    id: "section-why-people-disagree",
    storyId,
    heading: "Why people disagree",
    sectionType: "perspective_intro",
    order: 6,
    body: [
      {
        id: "segment-disagree-1",
        text:
          "One perspective emphasizes equal political opportunity for Black voters. Another emphasizes constitutional limits on sorting voters by race.",
        claimId: "claim-core-conflict"
      },
      {
        id: "segment-disagree-2",
        text:
          " A third focuses on giving states clear rules, while a fourth focuses on representation and partisan consequences.",
        claimId: "claim-core-conflict"
      }
    ],
    keyTakeaway:
      "The disagreement is structured around real tradeoffs, not a simple two-team fight.",
    relatedConceptIds: [
      "concept-section-2",
      "concept-equal-protection-clause",
      "concept-redistricting"
    ],
    relatedActorIds: [
      "actor-black-voters-louisiana",
      "actor-louisiana-legislature",
      "actor-callais-challengers"
    ],
    relatedSourceIds: ["source-legal-analysis-background"],
    relatedClaimIds: ["claim-core-conflict"]
  },
  {
    id: "section-what-this-could-affect-next",
    storyId,
    heading: "What this could affect next",
    sectionType: "impact",
    order: 7,
    body: [
      {
        id: "segment-affect-next-1",
        text:
          "The decision could affect future redistricting cases where race, geography, party preference, and representation overlap.",
        claimId: "claim-impact-prediction"
      },
      {
        id: "segment-affect-next-2",
        text:
          " That is an impact prediction, not an established fact about every future map.",
        claimId: "claim-impact-prediction"
      }
    ],
    keyTakeaway:
      "The likely effect reaches beyond Louisiana, but the breadth depends on how courts apply the reasoning.",
    relatedConceptIds: [
      "concept-redistricting",
      "concept-racial-gerrymandering",
      "concept-section-2"
    ],
    relatedActorIds: ["actor-supreme-court", "actor-louisiana-legislature"],
    relatedSourceIds: ["source-legal-analysis-background"],
    relatedClaimIds: ["claim-impact-prediction"]
  },
  {
    id: "section-what-remains-uncertain",
    storyId,
    heading: "What remains uncertain",
    sectionType: "uncertainty",
    order: 8,
    body: [
      {
        id: "segment-uncertain-1",
        text:
          "What remains uncertain is how broadly future courts and mapmakers will read the decision.",
        claimId: "claim-uncertainty"
      },
      {
        id: "segment-uncertain-2",
        text:
          " The source materials can show the legal reasoning, but they cannot settle every practical political effect in advance.",
        sourceId: "source-supreme-court-case-materials",
        claimId: "claim-uncertainty"
      }
    ],
    keyTakeaway:
      "Clear should label uncertainty directly rather than treating predictions as facts.",
    relatedConceptIds: [
      "concept-redistricting",
      "concept-equal-protection-clause"
    ],
    relatedActorIds: ["actor-supreme-court"],
    relatedSourceIds: ["source-supreme-court-case-materials"],
    relatedClaimIds: ["claim-uncertainty"]
  }
] satisfies StorySection[];

const perspectives = [
  {
    id: "perspective-minority-representation",
    storyId,
    title: "Minority representation and voting rights",
    perspectiveType: "civil_rights",
    mainClaim:
      "Race-conscious districting may sometimes be necessary to prevent minority voters from having their political power diluted.",
    underlyingValue: "Equal political opportunity.",
    supportingArgument:
      "If voting patterns and geography make it difficult for Black voters to elect preferred candidates, Section 2 may require a map that gives those voters a realistic opportunity.",
    evidenceSummary:
      "This perspective relies on vote-dilution doctrine, local voting patterns, and the history of Section 2 redistricting cases.",
    tradeoff:
      "The government may need to consider race to remedy racial inequality in voting power.",
    strongestCounterargument: {
      id: "counterargument-race-predominance-risk",
      targetPerspectiveId: "perspective-minority-representation",
      argumentText:
        "Using race as a central map-drawing factor can conflict with the Constitution's limits on racial classification.",
      whyItMatters:
        "A remedy for vote dilution can still be unconstitutional if race overwhelms ordinary districting principles.",
      whatWouldStrengthenIt:
        "Evidence that the replacement district was shaped mainly around race rather than a specific Section 2 need.",
      whatWouldWeakenIt:
        "Evidence that the map closely matched a likely Section 2 violation and respected districting principles where possible.",
      relatedSourceIds: [
        "source-lower-court-record",
        "source-legal-analysis-background"
      ]
    },
    relatedSourceIds: ["source-voting-rights-act", "source-lower-court-record"]
  },
  {
    id: "perspective-equal-protection",
    storyId,
    title: "Equal protection and race-neutral government",
    perspectiveType: "constitutional",
    mainClaim:
      "The government should not sort voters by race unless it has an extremely strong legal justification.",
    underlyingValue: "Constitutional limits on race-based government action.",
    supportingArgument:
      "If race predominates over ordinary districting principles, courts should require a compelling interest and a carefully limited remedy.",
    evidenceSummary:
      "This perspective relies on racial-gerrymandering doctrine and equal protection limits.",
    tradeoff:
      "Some minority voters may have less electoral influence if states cannot use race-conscious remedies as easily.",
    strongestCounterargument: {
      id: "counterargument-race-neutrality-risk",
      targetPerspectiveId: "perspective-equal-protection",
      argumentText:
        "A formally race-neutral approach may ignore real patterns of racial vote dilution.",
      whyItMatters:
        "If mapmakers cannot respond to race-linked voting patterns, Section 2 remedies may become harder to draw.",
      whatWouldStrengthenIt:
        "Evidence that the state had less race-focused ways to address the legal problem.",
      whatWouldWeakenIt:
        "Evidence that ignoring race would preserve a map that unlawfully dilutes minority voting power.",
      relatedSourceIds: [
        "source-voting-rights-act",
        "source-legal-analysis-background"
      ]
    },
    relatedSourceIds: [
      "source-lower-court-record",
      "source-legal-analysis-background"
    ]
  },
  {
    id: "perspective-state-flexibility",
    storyId,
    title: "Election administration and state flexibility",
    perspectiveType: "administrative",
    mainClaim:
      "States need clear rules for drawing maps without being trapped between violating the Voting Rights Act and violating the Constitution.",
    underlyingValue: "Governability and legal clarity.",
    supportingArgument:
      "Mapmakers need workable guidance before elections, not only after years of litigation.",
    evidenceSummary:
      "This perspective focuses on the procedural history and the difficulty of drawing lawful districts under overlapping legal standards.",
    tradeoff:
      "Clear rules can sometimes simplify hard facts and leave less room for case-specific remedies.",
    strongestCounterargument: {
      id: "counterargument-flexibility-accountability-risk",
      targetPerspectiveId: "perspective-state-flexibility",
      argumentText:
        "Too much flexibility may let states avoid meaningful remedies for minority vote dilution.",
      whyItMatters:
        "Administrative ease should not erase federal protections for equal political opportunity.",
      whatWouldStrengthenIt:
        "Evidence that flexible standards have allowed states to preserve maps that weaken minority voting power.",
      whatWouldWeakenIt:
        "Evidence that clear standards still require careful proof and meaningful remedies.",
      relatedSourceIds: ["source-voting-rights-act"]
    },
    relatedSourceIds: [
      "source-louisiana-redistricting-materials",
      "source-lower-court-record"
    ]
  },
  {
    id: "perspective-democratic-power",
    storyId,
    title: "Democratic power and partisan consequences",
    perspectiveType: "democratic_representation",
    mainClaim:
      "The decision matters not only as a legal ruling but also because redistricting affects representation and partisan power.",
    underlyingValue: "Fair democratic representation.",
    supportingArgument:
      "Congressional maps shape who has a realistic chance to elect representatives, and those effects can overlap with party competition.",
    evidenceSummary:
      "This perspective treats the legal dispute as part of a broader representation system.",
    tradeoff:
      "Focusing on political consequences can obscure the specific legal standards the Court must apply.",
    strongestCounterargument: {
      id: "counterargument-law-not-party-scorecard",
      targetPerspectiveId: "perspective-democratic-power",
      argumentText:
        "The legal question should not be reduced to which party benefits from a map.",
      whyItMatters:
        "Clear should explain partisan consequences without turning the case into a team scoreboard.",
      whatWouldStrengthenIt:
        "Evidence that commentary is ignoring the constitutional and statutory questions.",
      whatWouldWeakenIt:
        "Evidence that legal rules are being applied in a way that predictably changes representation.",
      relatedSourceIds: ["source-legal-analysis-background"]
    },
    relatedSourceIds: ["source-legal-analysis-background"]
  }
] satisfies Perspective[];

export const louisianaCallaisStory = {
  id: storyId,
  title: "Louisiana v. Callais",
  shortTitle: "Callais",
  dek:
    "A Supreme Court redistricting case about what happens when voting-rights remedies and constitutional limits on race-conscious districting collide.",
  canonicalEventDate: "2026",
  publishedAt: "2026-05-13",
  updatedAt: "2026-05-13",
  domain: ["voting_rights", "supreme_court", "constitutional_law", "civil_rights"],
  topicTags: ["Voting Rights", "Supreme Court", "Redistricting"],
  contextLevel: "high",
  estimatedReadTimeMinutes: 12,
  summary:
    "Louisiana v. Callais asks how far a state may go to fix possible minority vote dilution before its map becomes an unconstitutional racial gerrymander.",
  whyItMatters:
    "The case could shape how states draw maps in places where race, geography, party preference, and representation are tightly connected.",
  centralQuestion:
    "How can a state comply with the Voting Rights Act without making race the overriding basis for district lines?",
  requiredConcepts: [
    {
      conceptId: "concept-voting-rights-act",
      name: "Voting Rights Act",
      requiredLevel: "basic",
      reason:
        "The replacement map was drawn in response to a Voting Rights Act dispute.",
      isBlocking: true,
      suggestedUserAction: "show_card"
    },
    {
      conceptId: "concept-section-2",
      name: "Section 2",
      requiredLevel: "intermediate",
      reason:
        "Section 2 is the specific voting-rights rule behind the vote-dilution argument.",
      isBlocking: true,
      suggestedUserAction: "check_understanding"
    },
    {
      conceptId: "concept-majority-minority-district",
      name: "Majority-minority district",
      requiredLevel: "basic",
      reason:
        "The dispute centers on whether Louisiana needed a second district where Black voters had a realistic opportunity to elect preferred candidates.",
      isBlocking: true,
      suggestedUserAction: "show_card"
    },
    {
      conceptId: "concept-racial-gerrymandering",
      name: "Racial gerrymandering",
      requiredLevel: "intermediate",
      reason:
        "The Callais challenge argues the replacement district relied too heavily on race.",
      isBlocking: true,
      suggestedUserAction: "check_understanding"
    },
    {
      conceptId: "concept-racial-vote-dilution",
      name: "Racial vote dilution",
      requiredLevel: "intermediate",
      reason:
        "Vote dilution explains why the earlier map was challenged even though voters could cast ballots.",
      isBlocking: true,
      suggestedUserAction: "show_card"
    },
    {
      conceptId: "concept-equal-protection-clause",
      name: "Equal Protection Clause",
      requiredLevel: "intermediate",
      reason:
        "Equal protection supplies the constitutional limit on race-conscious districting.",
      isBlocking: true,
      suggestedUserAction: "check_understanding"
    },
    {
      conceptId: "concept-strict-scrutiny",
      name: "Strict scrutiny",
      requiredLevel: "intermediate",
      reason:
        "Strict scrutiny is the review that applies if race predominated.",
      isBlocking: false,
      suggestedUserAction: "optional_deep_dive"
    },
    {
      conceptId: "concept-redistricting",
      name: "Redistricting",
      requiredLevel: "basic",
      reason:
        "The whole case begins with how Louisiana redrew congressional district lines.",
      isBlocking: true,
      suggestedUserAction: "show_card"
    }
  ],
  sections,
  actors,
  timeline,
  claims,
  perspectives,
  sources,
  glossaryTerms,
  contextCheck: {
    id: "context-check-louisiana-callais",
    storyId,
    title: "Check your context first",
    description:
      "Three quick questions can help Clear decide which explanations to show as you read.",
    questions: [
      {
        id: "context-question-vra-purpose",
        conceptId: "concept-voting-rights-act",
        questionText:
          "What is the Voting Rights Act mainly meant to protect against?",
        answerType: "multiple_choice",
        choices: [
          "States changing election dates",
          "Racial discrimination in voting",
          "Political parties choosing candidates",
          "The Supreme Court reviewing elections"
        ],
        correctAnswer: 1,
        explanation:
          "The Voting Rights Act is a federal civil-rights law designed to protect against racial discrimination in voting."
      },
      {
        id: "context-question-vote-dilution",
        conceptId: "concept-racial-vote-dilution",
        questionText:
          "In this story, what does racial vote dilution focus on?",
        answerType: "multiple_choice",
        choices: [
          "Whether voters are allowed to cast ballots at all",
          "Whether a district map weakens minority voters' practical electoral power",
          "Whether political parties hold primary elections",
          "Whether the Supreme Court writes a unanimous opinion"
        ],
        correctAnswer: 1,
        explanation:
          "Vote dilution is about electoral opportunity and practical voting power, not just formal ballot access."
      },
      {
        id: "context-question-strict-scrutiny",
        conceptId: "concept-strict-scrutiny",
        questionText:
          "What triggers strict scrutiny in a racial-gerrymandering claim?",
        answerType: "multiple_choice",
        choices: [
          "A district has changed since the last census",
          "Race predominated over traditional districting principles",
          "A map helps one political party",
          "A legislature used public hearings"
        ],
        correctAnswer: 1,
        explanation:
          "If race predominated, the state must show a compelling interest and a narrowly tailored response."
      }
    ],
    resultRules: [
      {
        condition: "all_questions_correct",
        recommendedConceptIds: [],
        message:
          "You have the basic context. Clear will still define key terms as they appear."
      },
      {
        condition: "missed_any_question",
        recommendedConceptIds: [
          "concept-voting-rights-act",
          "concept-racial-vote-dilution",
          "concept-strict-scrutiny"
        ],
        message:
          "A few concepts may be worth reviewing first."
      }
    ]
  },
  synthesisInteraction: {
    id: "synthesis-louisiana-callais",
    storyId,
    prompt: "After reading, what changed?",
    interactionType: "single_select",
    options: [
      {
        id: "synthesis-understand-better",
        label: "I understand the issue better, but my view did not change.",
        meaning:
          "The user gained clarity without reporting a shift in position.",
        updates: [
          {
            signalType: "completed_synthesis",
            targetId: storyId,
            value: "understand_better"
          }
        ]
      },
      {
        id: "synthesis-opposing-argument",
        label: "I understand the opposing argument better.",
        meaning:
          "The user found the structured disagreement useful.",
        updates: [
          {
            signalType: "completed_synthesis",
            targetId: "perspective-comparison",
            value: "opposing_argument"
          }
        ]
      },
      {
        id: "synthesis-less-sure",
        label: "I am less sure than before.",
        meaning:
          "The user recognized uncertainty or complexity.",
        updates: [
          {
            signalType: "completed_synthesis",
            targetId: storyId,
            value: "less_sure"
          }
        ]
      },
      {
        id: "synthesis-view-changed",
        label: "I changed my view somewhat.",
        meaning:
          "The user reports a modest change without ideology inference.",
        updates: [
          {
            signalType: "completed_synthesis",
            targetId: storyId,
            value: "view_changed_somewhat"
          }
        ]
      },
      {
        id: "synthesis-more-context",
        label: "I still need more context.",
        meaning:
          "The user may benefit from additional scaffolding.",
        updates: [
          {
            signalType: "requested_more_context",
            targetId: storyId,
            value: true
          }
        ]
      }
    ],
    followUpPrompt: "Which part helped most?"
  },
  editorialStatus: "draft"
} satisfies Story;
