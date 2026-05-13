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
  sources: Array<{
    title: string;
    note: string;
  }>;
};

export const storySections: StorySection[] = [
  { id: "context", label: "Context you may need" },
  { id: "check", label: "Optional context check" },
  { id: "concept", label: "Concept deep dive" },
  { id: "breakdown", label: "Full story breakdown" },
  { id: "definitions", label: "Inline definitions" },
  { id: "actors", label: "Actors and institutions" },
  { id: "timeline", label: "Timeline" },
  { id: "perspectives", label: "Perspective comparison" },
  { id: "sources", label: "Source transparency" },
  { id: "synthesis", label: "Lightweight synthesis" }
];

export const featuredStory: Story = {
  title: "Louisiana v. Callais",
  summary:
    "A Supreme Court redistricting case about how Louisiana should draw congressional districts when voting rights law and constitutional limits on race-conscious districting collide.",
  whyItMatters:
    "The case could shape how states draw maps in places where race, geography, party preference, and representation are tightly connected.",
  href: "/story/louisiana-v-callais",
  tags: ["Supreme Court", "Voting rights", "Redistricting"],
  definitions: [
    {
      term: "Racial gerrymandering",
      description:
        "A claim that race was used too heavily when drawing district lines."
    },
    {
      term: "Majority-Black district",
      description:
        "A district where Black residents make up more than half of the voting-age population."
    },
    {
      term: "Section 2",
      description:
        "A part of the Voting Rights Act that can prohibit election rules or maps that dilute minority voting power."
    }
  ],
  actors: [
    {
      name: "Louisiana state officials",
      role: "Responsible for defending the congressional map adopted by the state."
    },
    {
      name: "Callais challengers",
      role: "Voters who argue the replacement map relies too heavily on race."
    },
    {
      name: "Voting rights plaintiffs",
      role: "Groups and voters who argued the earlier map diluted Black voting power."
    },
    {
      name: "U.S. Supreme Court",
      role: "The institution weighing how these legal duties should fit together."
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
      date: "After challenge",
      event: "Courts consider whether the Voting Rights Act requires a second district."
    },
    {
      date: "Replacement map",
      event: "Louisiana draws a new map, which then faces a racial gerrymandering challenge."
    }
  ],
  perspectives: [
    {
      label: "Voting rights concern",
      claim: "A map can be unlawful if it dilutes Black voters' ability to elect candidates.",
      reasoning:
        "This view emphasizes the Voting Rights Act and asks whether the map fairly reflects a politically cohesive minority community."
    },
    {
      label: "Equal protection concern",
      claim: "A map can also be unlawful if race dominates the drawing of district lines.",
      reasoning:
        "This view emphasizes constitutional limits and asks whether the state subordinated traditional districting principles to race."
    }
  ],
  sources: [
    {
      title: "Court filings and opinions",
      note: "Useful for tracing the procedural history and the legal questions presented."
    },
    {
      title: "State redistricting materials",
      note: "Useful for understanding the maps, districts, and legislative choices."
    },
    {
      title: "Voting Rights Act background",
      note: "Useful for explaining Section 2 without scoring the source or labeling ideology."
    }
  ]
};
