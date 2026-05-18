export type StorySection = {
  id: string;
  label: string;
};

export type StorySource = {
  title: string;
  publisher: string;
  url: string;
  note: string;
};

type ContextBriefItem = {
  label: string;
  title: string;
  body: string;
};

type DecisionBrief = {
  kicker: string;
  title: string;
  summary: string;
  points: Array<{
    label: string;
    body: string;
  }>;
};

type ArticleSection = {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  helperNote?: {
    label: string;
    title: string;
    body: string;
  };
};

export type Story = {
  title: string;
  status: string;
  lastReviewedAt: string;
  summary: string;
  whyItMatters: string;
  href: string;
  tags: string[];
  contextBrief: ContextBriefItem[];
  decisionBrief: DecisionBrief;
  articleSections: ArticleSection[];
  definitions: Array<{
    term: string;
    description: string;
  }>;
  actors: Array<{
    name: string;
    role: string;
  }>;
  timeline: Array<{
    date: string;
    event: string;
  }>;
  perspectives: Array<{
    label: string;
    claim: string;
    reasoning: string;
  }>;
  sources: StorySource[];
};

export const storySections: StorySection[] = [
  { id: "context", label: "Before the article" },
  { id: "decision", label: "Decision brief" },
  { id: "article", label: "The story" },
  { id: "definitions", label: "Companion notes" },
  { id: "timeline", label: "Timeline" },
  { id: "perspectives", label: "Disagreement" },
  { id: "sources", label: "Source ledger" },
  { id: "synthesis", label: "Carry forward" }
];

export const featuredStory: Story = {
  title: "Louisiana v. Callais",
  status: "Decided April 29, 2026",
  lastReviewedAt: "May 18, 2026",
  summary:
    "A Supreme Court redistricting decision about when the Voting Rights Act can justify race-conscious congressional maps and when a map becomes an unconstitutional racial gerrymander.",
  whyItMatters:
    "The decision changes how states, voting rights advocates, and courts may evaluate district maps where race, geography, party preference, and representation are tightly connected.",
  href: "/story/louisiana-v-callais",
  tags: ["Supreme Court", "Voting rights", "Decided case"],
  contextBrief: [
    {
      label: "The map",
      title: "Louisiana has six congressional districts.",
      body: "After the 2020 census, the state first adopted a map with one majority-Black district, then replaced it with SB8, a map with two."
    },
    {
      label: "The tension",
      title: "Two legal commands pointed in different directions.",
      body: "Section 2 of the Voting Rights Act can require states to address minority vote dilution, while the Equal Protection Clause limits maps driven predominantly by race."
    },
    {
      label: "The question",
      title: "Was SB8 a lawful fix or a racial gerrymander?",
      body: "The Court had to decide whether Louisiana had enough Voting Rights Act justification for the second majority-Black district."
    }
  ],
  decisionBrief: {
    kicker: "Decision brief",
    title: "The Court said Section 2 did not require SB8 on these facts.",
    summary:
      "Because the Voting Rights Act did not compel Louisiana to draw the second majority-Black district in SB8, the state lacked a compelling justification for a map the lower court found was driven too heavily by race.",
    points: [
      {
        label: "Holding",
        body: "The Supreme Court affirmed the lower court's judgment that SB8 was an unconstitutional racial gerrymander."
      },
      {
        label: "Practical effect",
        body: "The decision narrows how states can rely on Section 2 when defending race-conscious district lines."
      },
      {
        label: "Reader lens",
        body: "The case is less about simple partisan advantage than about how race, geography, party preference, and representation overlap."
      }
    ]
  },
  articleSections: [
    {
      id: "article",
      eyebrow: "The story",
      title: "A replacement map became the center of a constitutional fight.",
      paragraphs: [
        "Louisiana's redistricting fight began after the 2020 census. The state adopted a congressional map with one majority-Black district, even though Black residents make up a larger share of the state's population than one district out of six might suggest.",
        "Voting rights plaintiffs challenged that first map under Section 2 of the Voting Rights Act, arguing it diluted Black voting power. Louisiana later enacted SB8, a replacement map that created a second majority-Black district.",
        "A different group of voters then challenged SB8. Their argument was that Louisiana had made race the dominant reason for the district lines, creating an unconstitutional racial gerrymander."
      ],
      helperNote: {
        label: "Companion note",
        title: "Why the case can feel counterintuitive",
        body: "The state was trying to respond to one voting rights problem, but that response created a separate constitutional problem."
      }
    },
    {
      id: "stakes",
      eyebrow: "Why it matters",
      title: "The ruling changes the room states have when race and districting overlap.",
      paragraphs: [
        "The majority concluded that Section 2 did not require Louisiana to create SB8's second majority-Black district on these facts. That meant the state could not use Voting Rights Act compliance as the compelling reason for the map.",
        "The dissent saw the case differently, warning that the decision weakens a core tool for addressing minority vote dilution. That disagreement is why the decision matters beyond Louisiana."
      ],
      helperNote: {
        label: "Keep in mind",
        title: "This is a boundary case.",
        body: "The decision does not make every race-conscious map unlawful, but it makes the justification question more demanding."
      }
    }
  ],
  definitions: [
    {
      term: "Racial gerrymandering",
      description:
        "A constitutional claim that race predominated when lawmakers drew district lines."
    },
    {
      term: "Majority-minority district",
      description:
        "A district where a racial or language minority group makes up a majority of the voting-age population."
    },
    {
      term: "Section 2 of the Voting Rights Act",
      description:
        "A federal voting rights provision used to challenge election rules or maps that deny minority voters an equal opportunity to participate and elect preferred candidates."
    },
    {
      term: "Strict scrutiny",
      description:
        "A demanding constitutional test that asks whether the government had a compelling reason for using race and used a narrowly tailored approach."
    }
  ],
  actors: [
    {
      name: "Louisiana state officials",
      role: "Defended the state maps and argued about how Louisiana could comply with federal voting law."
    },
    {
      name: "Phillip Callais and other challengers",
      role: "Voters who challenged Louisiana's SB8 map as an unconstitutional racial gerrymander."
    },
    {
      name: "Press Robinson and other voting rights plaintiffs",
      role: "Plaintiffs who argued Louisiana's earlier map diluted Black voting power under Section 2."
    },
    {
      name: "U.S. Supreme Court",
      role: "Affirmed the lower court's judgment that SB8 was an unconstitutional racial gerrymander."
    }
  ],
  timeline: [
    {
      date: "2020",
      event: "The census gives states new population numbers for redistricting."
    },
    {
      date: "2022",
      event: "Louisiana adopts a congressional map with one majority-Black district."
    },
    {
      date: "2024",
      event: "Louisiana enacts SB8, a replacement map with a second majority-Black district."
    },
    {
      date: "April 30, 2024",
      event: "A three-judge federal court holds that SB8 violates the Equal Protection Clause."
    },
    {
      date: "March 24, 2025",
      event: "The Supreme Court hears the first argument in the consolidated cases."
    },
    {
      date: "October 15, 2025",
      event: "The Court hears reargument after asking for more briefing on the constitutional question."
    },
    {
      date: "April 29, 2026",
      event: "The Supreme Court affirms the lower court and remands the case."
    }
  ],
  perspectives: [
    {
      label: "Majority's view",
      claim: "Section 2 did not require Louisiana to create the second majority-minority district in SB8.",
      reasoning:
        "The majority concluded that compliance with the Voting Rights Act did not justify Louisiana's race-conscious map on these facts."
    },
    {
      label: "Dissent's view",
      claim: "The decision sharply limits a core tool for addressing minority vote dilution.",
      reasoning:
        "The dissent argued that the ruling weakens Section 2 protection where racial vote dilution and districting choices intersect."
    }
  ],
  sources: [
    {
      title: "Louisiana v. Callais slip opinion",
      publisher: "Supreme Court of the United States",
      url: "https://www.supremecourt.gov/opinions/25pdf/24-109_21o3.pdf",
      note: "Primary source for the Court's holding, lineup, procedural history, concurrence, and dissent."
    },
    {
      title: "No. 24-109 docket",
      publisher: "Supreme Court of the United States",
      url: "https://www.supremecourt.gov/docket/docketfiles/html/public/24-109.html",
      note: "Primary source for briefing, argument, reargument, and post-decision procedural entries."
    },
    {
      title: "Section 2 of the Voting Rights Act",
      publisher: "Legal Information Institute",
      url: "https://www.law.cornell.edu/uscode/text/52/10301",
      note: "Reference source for the statutory language readers need to understand the competing legal claims."
    }
  ]
};
