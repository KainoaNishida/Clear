import { describe, expect, it } from "vitest";

import type { RawSourceDocument } from "@/src/content-model";

import { normalizeSourceDocument } from "./normalizeSourceDocument";

describe("normalizeSourceDocument", () => {
  it("normalizes source metadata and preserves storage limitations", () => {
    const raw: RawSourceDocument = {
      id: "raw-test",
      url: "https://example.com/story",
      title: "  Test source  ",
      publisher: "Example News",
      sourceType: "unknown",
      fetchedAt: "2026-05-14T00:00:00.000Z",
      excerpt: "A short excerpt about a court dispute.",
      storageStatus: "excerpt_only"
    };

    const normalized = normalizeSourceDocument(raw);

    expect(normalized.id).toBe("normalized-raw-test");
    expect(normalized.title).toBe("Test source");
    expect(normalized.sourceType).toBe("news_reporting");
    expect(normalized.contentHash).toHaveLength(64);
    expect(normalized.limitations).toContain("excerpt");
  });
});
