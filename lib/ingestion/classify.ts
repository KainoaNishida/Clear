const civicLegalTerms = [
  "appeals court",
  "attorney general",
  "ballot",
  "bill",
  "congress",
  "constitutional",
  "court",
  "district court",
  "election",
  "federal judge",
  "governor",
  "injunction",
  "legislature",
  "lawsuit",
  "policy",
  "redistricting",
  "regulation",
  "rights",
  "senate",
  "statute",
  "supreme court",
  "voting"
];

export function classifyCivicLegalRelevance(input: {
  title: string;
  excerpt?: string | null;
  bodyText?: string | null;
}) {
  const haystack = `${input.title} ${input.excerpt ?? ""} ${
    input.bodyText ?? ""
  }`.toLowerCase();
  const matchedTerms = civicLegalTerms.filter((term) => haystack.includes(term));
  const score = matchedTerms.length;

  return {
    relevant: score > 0,
    score,
    topicTags: matchedTerms.slice(0, 5).map((term) => titleCase(term)),
    reason:
      score > 0
        ? `Matched civic/legal signals: ${matchedTerms.slice(0, 4).join(", ")}.`
        : "No civic/legal signals matched the v1 classifier."
  };
}

function titleCase(input: string): string {
  return input.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

