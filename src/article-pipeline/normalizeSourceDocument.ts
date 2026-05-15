import { createHash } from "crypto";

import type {
  NormalizedSourceDocument,
  RawSourceDocument
} from "@/src/content-model";
import type { SourceType } from "@/src/content-model/source";

const legalPublishers = ["supreme court", "scotus", "court", "law", "legal"];
const governmentPublishers = [".gov", "legislature", "secretary of state"];
const advocacyPublishers = ["aclu", "naacp", "campaign legal", "project"];

export function normalizeSourceDocument(
  raw: RawSourceDocument
): NormalizedSourceDocument {
  const normalizedText = normalizeWhitespace(raw.rawText ?? raw.excerpt ?? "");
  const contentHash =
    raw.contentHash ??
    createHash("sha256")
      .update(
        [
          raw.url ?? "",
          raw.title,
          raw.publisher,
          normalizedText,
          raw.excerpt ?? ""
        ].join("\n")
      )
      .digest("hex");

  return {
    id: `normalized-${raw.id}`,
    rawSourceId: raw.id,
    title: raw.title.trim(),
    publisher: raw.publisher.trim(),
    author: raw.author?.trim(),
    sourceType: classifySourceType(raw),
    url: raw.url,
    datePublished: raw.publishedAt,
    normalizedText,
    excerpt: raw.excerpt?.trim(),
    storageStatus: raw.storageStatus,
    contentHash,
    whyIncluded: buildWhyIncluded(raw),
    limitations: buildLimitations(raw)
  };
}

function classifySourceType(raw: RawSourceDocument): SourceType {
  if (raw.sourceType !== "unknown") {
    return raw.sourceType;
  }

  const haystack = `${raw.publisher} ${raw.title} ${raw.url ?? ""}`.toLowerCase();

  if (haystack.includes("opinion") || legalPublishers.some((term) => haystack.includes(term))) {
    return "legal_analysis";
  }

  if (governmentPublishers.some((term) => haystack.includes(term))) {
    return "government";
  }

  if (advocacyPublishers.some((term) => haystack.includes(term))) {
    return "advocacy";
  }

  return "news_reporting";
}

function buildWhyIncluded(raw: RawSourceDocument) {
  if (raw.editorNotes) {
    return raw.editorNotes;
  }

  if (raw.sourceType === "court_opinion" || raw.sourceType === "primary") {
    return "Included as primary source material for claims and legal context.";
  }

  return "Included for editorial review as candidate source material.";
}

function buildLimitations(raw: RawSourceDocument) {
  if (raw.storageStatus === "metadata_only") {
    return "Only metadata is stored; editors should consult the original source before relying on claims.";
  }

  if (raw.storageStatus === "excerpt_only") {
    return "Only a short excerpt is stored to respect source-use limits.";
  }

  return undefined;
}

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}
