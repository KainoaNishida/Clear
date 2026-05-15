export type StorySection = {
  id: string;
  label: string;
};

export type Story = {
  title: string;
  summary: string;
  whyItMatters: string;
  href: string;
  tags: string[];
  card: {
    whyThisIsHard: string;
    requiredConcepts: string[];
    contextLevel: {
      label: string;
      value: string;
      description: string;
    };
    ctaLabel: string;
  };
  sections: StorySection[];
};

export type Concept = {
  id: string;
  name: string;
  shortDefinition: string;
  whyItMattersHere: string;
  explanation: string;
  example: string;
  commonConfusion: string;
  relatedConceptIds?: string[];
};

export type GlossaryTerm = {
  id: string;
  term: string;
  short_definition: string;
  why_it_matters_here: string;
};

export type Actor = {
  id: string;
  name: string;
  role: string;
  detail: string;
};

export type TimelineEvent = {
  id: string;
  date: string;
  event: string;
  detail: string;
};

export type Source = {
  id: string;
  title: string;
  note: string;
  detail: string;
};

export type Claim = {
  id: string;
  text: string;
};

export type AnnotatedTextSegment = {
  text: string;
  glossary_term_id?: string;
};

export type StoryBreakdownItem = {
  id: string;
  question: string;
  answerSegments: AnnotatedTextSegment[];
  relatedConceptIds?: string[];
  relatedActorIds?: string[];
  relatedSourceIds?: string[];
};

export type VisualPlaceholder = {
  id: string;
  title: string;
  label: string;
  description: string;
};

export type ArticleSection = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  paragraphs: AnnotatedTextSegment[][];
  context: {
    title: string;
    body: string;
    bullets: string[];
    keyTermIds: string[];
    actorIds?: string[];
    sourceIds?: string[];
    visualIds?: string[];
  };
};

export type Perspective = {
  id: string;
  label: string;
  claim: string;
  reasoning: string;
  detail: string;
};

export type Counterargument = {
  id: string;
  claim: string;
  reasoning: string;
  detail: string;
};

export type ContextCheck = {
  section: {
    id: string;
    eyebrow: string;
    title: string;
  };
  question: string;
  answer: string;
};

export type ConceptDeepDive = {
  conceptId: string;
  section: {
    id: string;
    eyebrow: string;
    title: string;
  };
  body: string;
};

export type SynthesisInteraction = {
  section: {
    id: string;
    eyebrow: string;
    title: string;
  };
  summary: string;
  questions: Array<{
    id: string;
    prompt: string;
    options: Array<{
      id: string;
      label: string;
    }>;
  }>;
  ctaLabel: string;
  ctaHref: string;
};

export const story: Story = {
  title: "Louisiana v. Callais",
  summary:
    "A Supreme Court redistricting case about how Louisiana should draw congressional districts when voting rights law and constitutional limits on race-conscious districting collide.",
  whyItMatters:
    "The case could shape how states draw maps in places where race, geography, party preference, and representation are tightly connected.",
  href: "/story/louisiana-v-callais",
  tags: ["Supreme Court", "Voting rights", "Redistricting"],
  card: {
    whyThisIsHard:
      "The legal question depends on several layers at once: Section 2 vote dilution, equal protection limits, district geography, and what counts as race driving the map.",
    requiredConcepts: [
      "Vote dilution",
      "Section 2",
      "Racial gerrymandering"
    ],
    contextLevel: {
      label: "Context level",
      value: "High",
      description: "Legal background, map history, and competing duties"
    },
    ctaLabel: "Read the article."
  },
  sections: [
    { id: "stakes", label: "What is at stake" },
    { id: "first-map", label: "The first map" },
    { id: "second-map", label: "The second map" },
    { id: "constitutional-line", label: "The constitutional line" },
    { id: "court-question", label: "The Court's question" },
    { id: "actors", label: "Actors" },
    { id: "timeline", label: "Timeline" },
    { id: "perspectives", label: "Perspectives" },
    { id: "counterarguments", label: "Counterarguments" },
    { id: "sources", label: "Sources" },
    { id: "synthesis", label: "Synthesis" }
  ]
};

const voteDilutionExplanation =
  "Racial vote dilution is the idea that a district map can weaken a racial minority group's political power even when every person still has one vote. In redistricting cases, courts look at whether voters who share a protected characteristic have been cracked apart, packed together, or otherwise placed in districts that limit their practical ability to elect preferred candidates.";

export const concepts: Concept[] = [
  {
    id: "voting-rights-act",
    name: "Voting Rights Act",
    shortDefinition:
      "A federal law that protects voters from election practices that deny equal political opportunity.",
    whyItMattersHere:
      "Louisiana's replacement map was drawn against the backdrop of a Voting Rights Act challenge to the state's earlier congressional map.",
    explanation:
      "The Voting Rights Act is not only about access to the ballot box. In redistricting, it can also reach district maps that leave minority voters with less opportunity than other voters to participate in the political process and elect representatives of choice.",
    example:
      "If a map consistently prevents a cohesive minority community from electing preferred candidates, plaintiffs may argue that the map violates the Act.",
    commonConfusion:
      "The Act does not simply require states to maximize minority representation. Courts apply legal tests to the facts, including geography, voting patterns, and whether a remedy can be drawn.",
    relatedConceptIds: ["section-2", "vote-dilution"]
  },
  {
    id: "vote-dilution",
    name: "Racial vote dilution",
    shortDefinition:
      "A map weakens a racial minority group's electoral power even though each person still casts one ballot.",
    whyItMattersHere:
      "The first challenge argued Louisiana's one majority-Black district left Black voters with too little power to elect preferred candidates.",
    explanation: voteDilutionExplanation,
    example:
      "If a compact group of voters is split across several districts, they may lose in each one even though they could elect a candidate together.",
    commonConfusion:
      "Vote dilution is not about someone losing the right to vote. It is about whether a map weakens a group's ability to translate votes into representation.",
    relatedConceptIds: ["voting-rights-act", "section-2", "majority-black-district"]
  },
  {
    id: "section-2",
    name: "Section 2",
    shortDefinition:
      "The part of the Voting Rights Act that can prohibit election systems that dilute minority voting strength.",
    whyItMattersHere:
      "It is the federal voting-rights rule Louisiana said it was trying to satisfy when drawing the replacement map.",
    explanation:
      "Section 2 looks at practical political opportunity, not just formal equality. In redistricting, courts ask whether minority voters are politically cohesive, whether other voters usually defeat their preferred candidates, and whether a reasonably configured district could give them a fair chance to elect. The remedy still has to fit districting principles and constitutional limits.",
    example:
      "A court may ask whether a second compact district could be drawn where Black voters have a fair chance to elect candidates of choice.",
    commonConfusion:
      "Section 2 does not automatically require proportional representation. It asks whether the political process is equally open under the legal test.",
    relatedConceptIds: ["voting-rights-act", "vote-dilution", "majority-black-district", "equal-protection"]
  },
  {
    id: "racial-gerrymandering",
    name: "Racial gerrymandering",
    shortDefinition:
      "A constitutional claim that race predominated over traditional districting principles.",
    whyItMattersHere:
      "The Callais challengers say the replacement map used race too heavily while trying to create a second majority-Black district.",
    explanation:
      "Race can be considered in some redistricting contexts, especially when a state is evaluating a Voting Rights Act problem. But under the Constitution, race cannot become the overriding reason for district lines unless the state satisfies strict scrutiny. That is why the case turns on how much race drove the map and whether the state had a sufficiently strong legal reason.",
    example:
      "A district that connects distant communities mainly to reach a racial target can raise racial-gerrymandering concerns.",
    commonConfusion:
      "This is different from partisan gerrymandering. The question here is whether race, not party advantage, predominated in the line drawing.",
    relatedConceptIds: ["equal-protection", "strict-scrutiny", "traditional-districting-principles"]
  },
  {
    id: "majority-black-district",
    name: "Majority-Black district",
    shortDefinition:
      "A district where Black residents make up more than half of the voting-age population.",
    whyItMattersHere:
      "The dispute centers on whether Louisiana needed a second district where Black voters could realistically elect preferred candidates.",
    explanation:
      "A majority-Black district can matter when voting is racially polarized, because crossing the 50 percent line may change whether Black voters can elect candidates of choice. But courts still examine geography, compactness, political behavior, and the reason the lines were drawn.",
    example:
      "Louisiana's original post-census map had one majority-Black congressional district out of six.",
    commonConfusion:
      "A majority-Black district is not automatically valid or invalid. The legal question depends on why it was drawn and what voting-rights problem it addresses.",
    relatedConceptIds: ["vote-dilution", "section-2"]
  },
  {
    id: "equal-protection",
    name: "Equal Protection Clause",
    shortDefinition:
      "The constitutional principle limiting how government may sort or treat people by race.",
    whyItMattersHere:
      "It is the constitutional counterweight to the Voting Rights Act argument in this case.",
    explanation:
      "The Equal Protection Clause does not forbid every awareness of race. It does require courts to closely examine maps when race predominates, because district lines can send representational signals and distribute political power in ways tied to racial classification.",
    example:
      "A state may need to show a strong reason if it subordinates compactness, boundaries, or communities mainly to sort voters by race.",
    commonConfusion:
      "Equal protection does not mean mapmakers must ignore race in every circumstance. It means race-based decision-making faces constitutional limits.",
    relatedConceptIds: ["strict-scrutiny", "racial-gerrymandering", "section-2"]
  },
  {
    id: "strict-scrutiny",
    name: "Strict scrutiny",
    shortDefinition:
      "The demanding constitutional review used when government action relies heavily on race.",
    whyItMattersHere:
      "If race predominated in Louisiana's replacement map, the state must show that its choices were narrowly tailored to a compelling interest.",
    explanation:
      "Strict scrutiny asks whether the government had a very strong reason for considering race and whether the action was carefully limited to that reason. In redistricting, the state may point to Voting Rights Act compliance, but it still has to show that the map did not use race more broadly than necessary.",
    example:
      "A state cannot simply say it wanted a district to hit a racial percentage. It must connect its race-conscious choices to a specific legal need.",
    commonConfusion:
      "Strict scrutiny is not always fatal, but it is intentionally demanding.",
    relatedConceptIds: ["equal-protection", "racial-gerrymandering", "section-2"]
  },
  {
    id: "traditional-districting-principles",
    name: "Traditional districting principles",
    shortDefinition:
      "Mapmaking considerations like compactness, contiguity, communities of interest, and respect for political boundaries.",
    whyItMattersHere:
      "They help courts decide whether race drove the map or whether the lines can be explained by ordinary redistricting goals.",
    explanation:
      "These principles are not a single fixed checklist, but they give courts a baseline for evaluating a map. If a district is unusually shaped or links distant areas, the state may need to explain whether those choices came from geography, communities, politics, race, or some mix of those factors.",
    example:
      "Keeping a district contiguous and reasonably compact are two common principles courts look for when reviewing a map.",
    commonConfusion:
      "Traditional principles are guideposts, not magic words. A state can name them and still lose if the facts show race actually drove the lines.",
    relatedConceptIds: ["racial-gerrymandering", "equal-protection"]
  }
];

export const conceptDeepDive: ConceptDeepDive = {
  conceptId: "vote-dilution",
  section: {
    id: "concept",
    eyebrow: "Concept deep dive",
    title: "What does vote dilution mean?"
  },
  body: voteDilutionExplanation
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: "voting-rights-act",
    term: "Voting Rights Act",
    short_definition:
      "A federal law that protects voters from election practices that deny equal political opportunity.",
    why_it_matters_here:
      "Louisiana's replacement map was drawn after courts considered whether the earlier map violated this law."
  },
  {
    id: "racial-gerrymandering",
    term: "Racial gerrymandering",
    short_definition:
      "A constitutional claim that race predominated over traditional districting principles.",
    why_it_matters_here:
      "The Callais challengers argue Louisiana's replacement map crossed this constitutional line."
  },
  {
    id: "majority-minority-district",
    term: "Majority-minority district",
    short_definition:
      "A district where a racial or language minority group makes up more than half of the voting-age population.",
    why_it_matters_here:
      "The dispute centers on whether Louisiana needed a second district where Black voters had a realistic chance to elect preferred candidates."
  },
  {
    id: "majority-black-district",
    term: "Majority-Black district",
    short_definition:
      "A district where Black residents make up more than half of the voting-age population.",
    why_it_matters_here:
      "The case turns on whether Louisiana needed a second such district and how that district was drawn."
  },
  {
    id: "section-2",
    term: "Section 2",
    short_definition:
      "A part of the Voting Rights Act that can prohibit election rules or maps that dilute minority voting power.",
    why_it_matters_here:
      "It is the voting-rights rule Louisiana was responding to when it drew the replacement map."
  },
  {
    id: "vote-dilution",
    term: "Racial vote dilution",
    short_definition:
      "A map weakens a racial minority group's political power even though each person can still vote.",
    why_it_matters_here:
      "The first challenge argued Louisiana's map diluted Black voting power."
  },
  {
    id: "equal-protection",
    term: "Equal protection",
    short_definition:
      "A constitutional principle limiting how government may treat people differently by race.",
    why_it_matters_here:
      "It is the constitutional limit the Court must weigh against voting-rights compliance."
  },
  {
    id: "strict-scrutiny",
    term: "Strict scrutiny",
    short_definition:
      "Demanding constitutional review for government action that relies heavily on race.",
    why_it_matters_here:
      "If race predominated in Louisiana's replacement map, the state must justify that choice under this standard."
  },
  {
    id: "traditional-districting-principles",
    term: "Traditional districting principles",
    short_definition:
      "Common mapmaking guideposts like compactness, contiguity, and respect for communities or boundaries.",
    why_it_matters_here:
      "They help courts decide whether race predominated when Louisiana drew the replacement district."
  }
];

export const actors: Actor[] = [
  {
    id: "louisiana-officials",
    name: "Louisiana state officials",
    role: "Responsible for defending the congressional map adopted by the state.",
    detail:
      "Their position sits between two legal risks: failing to address a Voting Rights Act problem, or drawing a replacement map that challengers say depends too much on race."
  },
  {
    id: "callais-challengers",
    name: "Callais challengers",
    role: "Voters who argue the replacement map relies too heavily on race.",
    detail:
      "They focus on equal protection and racial gerrymandering, arguing that the new district's shape and design show race predominated."
  },
  {
    id: "voting-rights-plaintiffs",
    name: "Voting rights plaintiffs",
    role: "Groups and voters who argued the earlier map diluted Black voting power.",
    detail:
      "They focus on Section 2 and the practical ability of Black voters in Louisiana to elect preferred candidates."
  },
  {
    id: "supreme-court",
    name: "U.S. Supreme Court",
    role: "The institution weighing how these legal duties should fit together.",
    detail:
      "The Court is being asked to clarify how states can respond to vote-dilution claims without crossing constitutional limits on race-conscious districting."
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: "census-2020",
    date: "2020",
    event: "The census gives states new population numbers for redistricting.",
    detail:
      "New census numbers require states to redraw congressional districts so each district has roughly equal population."
  },
  {
    id: "map-2022",
    date: "2022",
    event: "Louisiana adopts a congressional map with one majority-Black district.",
    detail:
      "That map becomes the first target of the dispute because challengers argue it leaves Black voters with too little electoral opportunity."
  },
  {
    id: "vra-challenge",
    date: "After challenge",
    event: "Courts consider whether the Voting Rights Act requires a second district.",
    detail:
      "The voting-rights challenge asks whether Section 2 requires another district where Black voters can elect preferred candidates."
  },
  {
    id: "replacement-map",
    date: "Replacement map",
    event: "Louisiana draws a new map, which then faces a racial gerrymandering challenge.",
    detail:
      "The new map tries to answer the voting-rights concern, but then raises the constitutional question of whether race drove the lines too strongly."
  }
];

export const sources: Source[] = [
  {
    id: "court-filings",
    title: "Court filings and opinions",
    note: "Useful for tracing the procedural history and the legal questions presented.",
    detail:
      "These materials show what each side asked the courts to decide and how the legal issues reached the Supreme Court."
  },
  {
    id: "state-redistricting-materials",
    title: "State redistricting materials",
    note: "Useful for understanding the maps, districts, and legislative choices.",
    detail:
      "Map materials help explain the district shapes, population choices, and stated reasons Louisiana used during redistricting."
  },
  {
    id: "vra-background",
    title: "Voting Rights Act background",
    note: "Useful for explaining Section 2 without scoring the source or labeling ideology.",
    detail:
      "Background material helps define vote dilution, racially polarized voting, and the legal test courts apply in Section 2 cases."
  }
];

export const claims: Claim[] = [
  {
    id: "post-census-map",
    text:
      "After the 2020 census, Louisiana adopted a congressional map with one majority-Black district. Challengers argued the Voting Rights Act required a second such district. The state later drew a replacement map, but another group challenged that map as an unconstitutional racial gerrymander."
  },
  {
    id: "core-legal-question",
    text:
      "That left the Supreme Court with a hard question: how should states comply with the Voting Rights Act without making race the overriding basis for district lines?"
  }
];

export const storyBreakdown: StoryBreakdownItem[] = [
  {
    id: "what-started-this",
    question: "What started the dispute?",
    answerSegments: [
      {
        text:
          "After the 2020 census, Louisiana adopted a congressional map with one "
      },
      {
        text: "majority-Black district",
        glossary_term_id: "majority-black-district"
      },
      { text: " out of six." }
    ],
    relatedConceptIds: ["majority-black-district"],
    relatedActorIds: ["louisiana-officials"],
    relatedSourceIds: ["state-redistricting-materials"]
  },
  {
    id: "why-first-map-challenged",
    question: "Why was that first map challenged?",
    answerSegments: [
      { text: "Voting rights plaintiffs argued the map " },
      {
        text: "diluted Black voting power",
        glossary_term_id: "vote-dilution"
      },
      { text: " and that " },
      { text: "Section 2", glossary_term_id: "section-2" },
      {
        text:
          " required a second district where Black voters could elect preferred candidates."
      }
    ],
    relatedConceptIds: ["vote-dilution", "section-2"],
    relatedActorIds: ["voting-rights-plaintiffs"],
    relatedSourceIds: ["court-filings", "vra-background"]
  },
  {
    id: "what-louisiana-did-next",
    question: "What did Louisiana do next?",
    answerSegments: [
      { text: "The state drew a replacement map with a second " },
      {
        text: "majority-Black district",
        glossary_term_id: "majority-black-district"
      },
      { text: " after courts considered the " },
      { text: "Voting Rights Act", glossary_term_id: "section-2" },
      { text: " claim." }
    ],
    relatedConceptIds: ["section-2", "majority-black-district"],
    relatedActorIds: ["louisiana-officials"],
    relatedSourceIds: ["court-filings", "state-redistricting-materials"]
  },
  {
    id: "why-replacement-map-challenged",
    question: "Why did the replacement map create a new problem?",
    answerSegments: [
      {
        text:
          "The Callais challengers argued the new district relied too heavily on race and crossed the constitutional line into "
      },
      {
        text: "racial gerrymandering",
        glossary_term_id: "racial-gerrymandering"
      },
      { text: "." }
    ],
    relatedConceptIds: ["racial-gerrymandering", "equal-protection"],
    relatedActorIds: ["callais-challengers"],
    relatedSourceIds: ["court-filings"]
  },
  {
    id: "what-court-must-balance",
    question: "What is the Supreme Court trying to balance?",
    answerSegments: [
      { text: "The Court has to decide how states can comply with " },
      { text: "voting-rights law", glossary_term_id: "section-2" },
      {
        text:
          " without making race the overriding basis for district lines under "
      },
      { text: "equal protection", glossary_term_id: "equal-protection" },
      { text: "." }
    ],
    relatedConceptIds: [
      "section-2",
      "equal-protection",
      "traditional-districting-principles"
    ],
    relatedActorIds: ["supreme-court"],
    relatedSourceIds: ["court-filings", "vra-background"]
  }
];

export const visualPlaceholders: VisualPlaceholder[] = [
  {
    id: "louisiana-district-map",
    title: "Louisiana district map",
    label: "Map placeholder",
    description:
      "A future map slot for comparing Louisiana's original congressional map with the replacement map."
  },
  {
    id: "vote-dilution-diagram",
    title: "Racial vote dilution diagram",
    label: "Diagram placeholder",
    description:
      "A future diagram slot for showing how cracking or packing voters can weaken electoral opportunity."
  },
  {
    id: "racial-gerrymandering-diagram",
    title: "Racial gerrymandering diagram",
    label: "Diagram placeholder",
    description:
      "A future diagram slot for showing when race appears to drive a district's shape more than traditional mapmaking rules."
  },
  {
    id: "case-timeline",
    title: "Case timeline",
    label: "Timeline placeholder",
    description:
      "A future visual timeline slot for the path from the 2020 census to the Supreme Court dispute."
  }
];

export const articleSections: ArticleSection[] = [
  {
    id: "stakes",
    eyebrow: "The stakes",
    title: "A redistricting case about two legal commands that can collide.",
    summary:
      "Louisiana v. Callais asks how far a state may go to fix minority vote dilution before its map becomes an unconstitutional racial gerrymander.",
    paragraphs: [
      [
        {
          text:
            "Louisiana has six congressional districts. After the 2020 census, the state adopted a map with one district where Black voters made up a majority of the voting-age population. Voting-rights plaintiffs said that was not enough: under the "
        },
        {
          text: "Voting Rights Act",
          glossary_term_id: "voting-rights-act"
        },
        {
          text:
            ", they argued, Louisiana needed a second district where Black voters could realistically elect preferred candidates."
        }
      ],
      [
        {
          text:
            "The state later drew a replacement map with a second majority-Black district. That did not end the dispute. A different group, the Callais challengers, said the replacement map made race do too much work."
        }
      ],
      [
        {
          text:
            "That is why the case is hard. One legal rule tells states not to dilute minority voting strength. Another tells states not to let race dominate district lines. The Supreme Court is being asked where those rules meet."
        }
      ]
    ],
    context: {
      title: "The central tension",
      body:
        "This is not just a fight over one map. It is about how states can respond to voting-rights duties while respecting constitutional limits on race-conscious districting.",
      bullets: [
        "Voting-rights law can require attention to race and political opportunity.",
        "Equal protection limits how much race can drive district lines.",
        "The replacement map is where those duties collide."
      ],
      keyTermIds: ["voting-rights-act", "vote-dilution", "equal-protection"],
      actorIds: ["louisiana-officials", "supreme-court"],
      sourceIds: ["court-filings"],
      visualIds: ["louisiana-district-map"]
    }
  },
  {
    id: "first-map",
    eyebrow: "The first map",
    title: "The first challenge was about racial vote dilution.",
    summary:
      "The first map kept Louisiana at one majority-Black congressional district, and plaintiffs argued that diluted Black voting power.",
    paragraphs: [
      [
        {
          text:
            "The first lawsuit focused on "
        },
        {
          text: "racial vote dilution",
          glossary_term_id: "vote-dilution"
        },
        {
          text:
            ". The claim was not that Black voters were unable to cast ballots. It was that the district lines weakened their practical ability to elect candidates of choice."
        }
      ],
      [
        {
          text:
            "In a redistricting case, that kind of claim often turns on "
        },
        {
          text: "Section 2",
          glossary_term_id: "section-2"
        },
        {
          text:
            ", the part of the Voting Rights Act that looks at whether minority voters have equal electoral opportunity under the totality of local facts."
        }
      ],
      [
        {
          text:
            "The plaintiffs argued that Louisiana's Black voters were politically cohesive enough, and geographically situated enough, that a second opportunity district could be drawn. That is the background for the replacement map."
        }
      ]
    ],
    context: {
      title: "What vote dilution means here",
      body:
        "Vote dilution is about electoral power. A map can treat every ballot formally the same while still weakening a community's opportunity to elect.",
      bullets: [
        "Courts look at voting patterns, geography, and possible district configurations.",
        "Section 2 does not guarantee proportional representation.",
        "The key question is equal opportunity, not a preferred party outcome."
      ],
      keyTermIds: ["vote-dilution", "section-2", "majority-minority-district"],
      actorIds: ["voting-rights-plaintiffs"],
      sourceIds: ["vra-background", "court-filings"],
      visualIds: ["vote-dilution-diagram"]
    }
  },
  {
    id: "second-map",
    eyebrow: "The replacement map",
    title: "Louisiana tried to answer the Voting Rights Act problem.",
    summary:
      "The replacement map created another majority-Black district, but that fix became the target of a new constitutional challenge.",
    paragraphs: [
      [
        {
          text:
            "After courts considered the Voting Rights Act challenge, Louisiana drew a replacement map. The new map included a second "
        },
        {
          text: "majority-minority district",
          glossary_term_id: "majority-minority-district"
        },
        {
          text:
            ", designed to give Black voters a stronger opportunity to elect their preferred candidates."
        }
      ],
      [
        {
          text:
            "But redistricting fixes can create new legal problems. The Callais challengers argued that Louisiana did not merely consider race; they said race predominated over ordinary districting principles."
        }
      ],
      [
        {
          text:
            "That shifted the case from a voting-rights question to a constitutional one: when does a race-conscious remedy become too race-driven?"
        }
      ]
    ],
    context: {
      title: "Why the fix became contested",
      body:
        "The replacement map is the hinge of the case. It responds to one legal concern while opening another.",
      bullets: [
        "A majority-minority district may be a remedy for vote dilution.",
        "The state still has to respect traditional districting principles.",
        "The challengers focus on whether race was the overriding explanation."
      ],
      keyTermIds: [
        "majority-minority-district",
        "racial-gerrymandering",
        "traditional-districting-principles"
      ],
      actorIds: ["louisiana-officials", "callais-challengers"],
      sourceIds: ["state-redistricting-materials", "court-filings"],
      visualIds: ["louisiana-district-map", "racial-gerrymandering-diagram"]
    }
  },
  {
    id: "constitutional-line",
    eyebrow: "The constitutional line",
    title: "The challengers say race drove the map too strongly.",
    summary:
      "A racial gerrymandering claim asks whether race predominated in the mapmaking and, if so, whether the state can justify that choice.",
    paragraphs: [
      [
        {
          text:
            "The Callais challengers frame the replacement map as a "
        },
        {
          text: "racial gerrymandering",
          glossary_term_id: "racial-gerrymandering"
        },
        {
          text:
            " problem. In that kind of claim, the question is whether race was the predominant reason for the district lines."
        }
      ],
      [
        {
          text:
            "If race predominated, the state faces "
        },
        {
          text: "strict scrutiny",
          glossary_term_id: "strict-scrutiny"
        },
        {
          text:
            ". That means Louisiana must show a compelling reason and a carefully tailored map, not just a general interest in improving representation."
        }
      ],
      [
        {
          text:
            "The constitutional issue does not mean mapmakers must pretend race never matters. It means that race cannot become the controlling reason for a district without a very strong legal justification."
        }
      ]
    ],
    context: {
      title: "How strict scrutiny enters",
      body:
        "Equal protection does not ban all awareness of race. It demands justification when race becomes the main driver.",
      bullets: [
        "Race predominance triggers demanding review.",
        "Voting Rights Act compliance can be a strong interest, but the remedy must be narrow.",
        "Traditional districting principles help courts test the state's explanation."
      ],
      keyTermIds: [
        "racial-gerrymandering",
        "equal-protection",
        "strict-scrutiny",
        "traditional-districting-principles"
      ],
      actorIds: ["callais-challengers", "supreme-court"],
      sourceIds: ["court-filings"],
      visualIds: ["racial-gerrymandering-diagram"]
    }
  },
  {
    id: "court-question",
    eyebrow: "The Supreme Court question",
    title: "The Court has to explain how both duties fit together.",
    summary:
      "The outcome could affect how states draw maps when race, geography, party preference, and representation overlap.",
    paragraphs: [
      [
        {
          text:
            "The Supreme Court is not simply choosing between race-conscious districts and race-blind districts. It is deciding how states should navigate two commands that can pull in different directions."
        }
      ],
      [
        {
          text:
            "If the Court gives states too little room to consider race, Section 2 remedies may become harder to draw. If it gives states too much room, racial targets may overwhelm ordinary mapmaking limits."
        }
      ],
      [
        {
          text:
            "That is why Louisiana v. Callais matters beyond Louisiana. It may shape the practical boundary between preventing vote dilution and avoiding race-dominant districting."
        }
      ]
    ],
    context: {
      title: "What to watch",
      body:
        "The decision could affect the instructions courts and legislatures use when redrawing districts after voting-rights challenges.",
      bullets: [
        "How much evidence must show that Section 2 required the remedy?",
        "How closely will courts inspect race-conscious district choices?",
        "What room remains for traditional districting principles and political realities?"
      ],
      keyTermIds: ["section-2", "equal-protection", "strict-scrutiny"],
      actorIds: ["supreme-court", "louisiana-officials"],
      sourceIds: ["court-filings", "vra-background"],
      visualIds: ["case-timeline"]
    }
  }
];

export const perspectives: Perspective[] = [
  {
    id: "voting-rights-concern",
    label: "Voting rights concern",
    claim: "A map can be unlawful if it dilutes Black voters' ability to elect candidates.",
    reasoning:
      "This view emphasizes the Voting Rights Act and asks whether the map fairly reflects a politically cohesive minority community.",
    detail:
      "The core worry is that a formally race-neutral map can still leave a protected group unable to elect preferred candidates when voting patterns and geography are considered."
  },
  {
    id: "equal-protection-concern",
    label: "Equal protection concern",
    claim: "A map can also be unlawful if race dominates the drawing of district lines.",
    reasoning:
      "This view emphasizes constitutional limits and asks whether the state subordinated traditional districting principles to race.",
    detail:
      "The core worry is that a state can go too far when trying to comply with voting-rights law, using race as the controlling explanation for district boundaries."
  }
];

export const counterarguments: Counterargument[] = [
  {
    id: "vra-compliance-risk",
    claim:
      "Avoiding race-conscious districting too strictly could make it harder to remedy minority vote dilution.",
    reasoning:
      "Voting rights plaintiffs can argue that Section 2 sometimes requires courts and mapmakers to examine race because dilution claims turn on minority voters' ability to elect preferred candidates.",
    detail:
      "This counterargument pushes back against treating any race-aware mapmaking as suspect. If race can never be examined closely, Section 2 remedies may become difficult to draw."
  },
  {
    id: "race-predominance-risk",
    claim:
      "Using the Voting Rights Act too broadly could encourage maps where race overwhelms traditional districting principles.",
    reasoning:
      "Callais challengers can argue that constitutional equal protection limits still matter even when a state says it is trying to comply with federal voting rights law.",
    detail:
      "This counterargument pushes back against using voting-rights compliance as a blanket defense. A state still has to explain why its map respects constitutional boundaries."
  }
];

export const contextCheck: ContextCheck = {
  section: {
    id: "check",
    eyebrow: "Optional context check",
    title: "A quick pause before the legal argument."
  },
  question: "What should I understand first?",
  answer:
    "The central tension is not simply which party benefits. It is whether Louisiana must draw a second district where Black voters can elect preferred candidates, and whether doing so relies too heavily on race."
};

export const synthesisInteraction: SynthesisInteraction = {
  section: {
    id: "synthesis",
    eyebrow: "Lightweight synthesis",
    title: "What to carry forward."
  },
  summary:
    "This case is about how a state navigates two obligations that can pull against each other: preventing minority vote dilution and avoiding district lines driven too heavily by race.",
  questions: [
    {
      id: "takeaway",
      prompt: "Which tension feels most important to remember?",
      options: [
        {
          id: "voting-rights-duty",
          label: "The state may need to prevent minority vote dilution."
        },
        {
          id: "constitutional-limit",
          label: "The state also cannot let race dominate the map."
        },
        {
          id: "both-at-once",
          label: "The hard part is meeting both duties at once."
        }
      ]
    },
    {
      id: "most-helpful-part",
      prompt: "Which part helped most?",
      options: [
        { id: "context-cards", label: "Context cards" },
        { id: "timeline", label: "Timeline" },
        { id: "actors", label: "Actors" },
        { id: "definitions", label: "Definitions" },
        { id: "perspectives", label: "Perspectives" },
        { id: "sources", label: "Sources" },
        { id: "counterargument", label: "Counterargument" }
      ]
    }
  ],
  ctaLabel: "Return home",
  ctaHref: "/"
};

export const contextSection = {
  id: "context",
  eyebrow: "Context you may need",
  title:
    "The case sits at the meeting point of redistricting, race, and voting power.",
  body:
    "Louisiana has six congressional districts. The dispute asks how the state should account for Black voters when drawing those districts, and how courts should weigh the Voting Rights Act against constitutional limits on race-conscious mapmaking.",
  tags: ["Redistricting", "Voting Rights Act", "Supreme Court"]
};

export const breakdownSection = {
  id: "breakdown",
  eyebrow: "Full story breakdown",
  title: "The short version of what happened."
};

export const glossarySection = {
  id: "definitions",
  eyebrow: "Inline clickable definitions",
  title: "Terms worth keeping close."
};

export const actorsSection = {
  id: "actors",
  eyebrow: "Actors and institutions",
  title: "Who is involved?"
};

export const timelineSection = {
  id: "timeline",
  eyebrow: "Timeline",
  title: "How the dispute moved."
};

export const perspectivesSection = {
  id: "perspectives",
  eyebrow: "Perspective comparison",
  title: "The disagreement is structured around competing legal duties."
};

export const counterargumentsSection = {
  id: "counterarguments",
  eyebrow: "Counterargument explorer",
  title: "How each concern pushes back on the other."
};

export const sourcesSection = {
  id: "sources",
  eyebrow: "Source transparency",
  title: "Where this placeholder summary points."
};
