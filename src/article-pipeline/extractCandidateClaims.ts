import type {
  ExtractedClaim,
  NormalizedSourceDocument
} from "@/src/content-model";

export function extractCandidateClaims(
  sources: NormalizedSourceDocument[]
): ExtractedClaim[] {
  return sources.flatMap((source) =>
    getCandidateSentences(source.normalizedText || source.excerpt || source.title)
      .slice(0, 4)
      .map((sentence, index) => ({
        id: `claim-${source.id}-${index + 1}`,
        sourceId: source.id,
        text: sentence,
        claimType: inferClaimType(sentence),
        confidence: source.sourceType === "court_opinion" ? "high" : "medium",
        needsEditorialReview: true
      }))
  );
}

function getCandidateSentences(text: string) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 40 && sentence.length <= 280);
}

function inferClaimType(text: string): ExtractedClaim["claimType"] {
  const lower = text.toLowerCase();

  if (lower.includes("could") || lower.includes("may") || lower.includes("might")) {
    return "impact_prediction";
  }

  if (lower.includes("argue") || lower.includes("contend") || lower.includes("claim")) {
    return "quoted_argument";
  }

  if (lower.includes("court") || lower.includes("constitution") || lower.includes("statute")) {
    return "legal_interpretation";
  }

  if (lower.includes("history") || lower.includes("since") || lower.includes("after")) {
    return "historical_context";
  }

  return "reported_fact";
}
