import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyCivicLegalRelevance } from "@/lib/ingestion/classify";
import { extractArticleFromHtml } from "@/lib/ingestion/extract";
import { parseRssItems } from "@/lib/ingestion/feed";
import { canonicalizeUrl, contentHashForText } from "@/lib/ingestion/url";
import { canTransitionCandidateStatus } from "@/lib/review/status";

test("canonicalizes URLs and removes tracking parameters", () => {
  const url = canonicalizeUrl(
    "https://Example.com/story/?utm_source=x&b=2&a=1#section"
  );

  assert.equal(url.href, "https://example.com/story?a=1&b=2");
});

test("creates stable content hashes", () => {
  assert.equal(contentHashForText(" story "), contentHashForText("story"));
});

test("extracts readable article text from HTML", () => {
  const article = extractArticleFromHtml(`
    <html>
      <head><title>Voting case advances</title></head>
      <body><script>ignore()</script><p>A federal court heard arguments.</p></body>
    </html>
  `);

  assert.equal(article.title, "Voting case advances");
  assert.match(article.bodyText, /federal court heard arguments/);
});

test("parses RSS items", () => {
  const items = parseRssItems(`
    <rss><channel><item><title><![CDATA[Court ruling]]></title><link>https://example.com/court</link><description>Summary</description></item></channel></rss>
  `);

  assert.equal(items.length, 1);
  assert.equal(items[0].title, "Court ruling");
});

test("classifies civic and legal relevance", () => {
  const result = classifyCivicLegalRelevance({
    title: "Supreme Court issues voting rights decision"
  });

  assert.equal(result.relevant, true);
  assert.ok(result.topicTags.length > 0);
});

test("guards candidate status transitions", () => {
  assert.equal(canTransitionCandidateStatus("needs_review", "approved"), true);
  assert.equal(canTransitionCandidateStatus("published", "rejected"), false);
});

