import assert from "node:assert/strict";
import { test } from "node:test";
import { featuredStory } from "@/lib/story";
import { validateArticleCompanionDocument } from "@/lib/article-document";

test("validates the seeded Article Companion document", () => {
  const parsed = validateArticleCompanionDocument(featuredStory);

  assert.equal(parsed.metadata.slug, "louisiana-v-callais");
  assert.equal(parsed.schemaVersion, "article-companion.v1");
});

test("rejects evidence maps that reference missing sources", () => {
  assert.throws(() =>
    validateArticleCompanionDocument({
      ...featuredStory,
      evidenceMap: {
        ...featuredStory.evidenceMap,
        context: ["missing-source"]
      }
    })
  );
});

