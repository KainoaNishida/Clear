import { aiDraftArticleCompanion } from "@/lib/ingestion/ai";
import { classifyCivicLegalRelevance } from "@/lib/ingestion/classify";
import { extractArticleFromHtml } from "@/lib/ingestion/extract";
import { parseRssItems } from "@/lib/ingestion/feed";
import { canonicalizeUrl, contentHashForText, slugify } from "@/lib/ingestion/url";
import { createManualRawArticle, storeDraftCandidate } from "@/lib/db/repository";
import type { ArticleCompanionDocument } from "@/lib/article-document";

export type IngestionRunResult = {
  fetchedFeeds: number;
  inspectedArticles: number;
  draftedCandidates: number;
  skippedArticles: number;
  mode: "database" | "local";
};

const seedFeeds = [
  {
    name: "Supreme Court opinions",
    publisher: "Supreme Court of the United States",
    url: "https://www.supremecourt.gov/rss/cases.xml"
  }
];

export async function runIngestionOnce(): Promise<IngestionRunResult> {
  if (process.env.CLEAR_INGESTION_DRY_RUN === "true") {
    return {
      fetchedFeeds: 0,
      inspectedArticles: 0,
      draftedCandidates: 0,
      skippedArticles: 0,
      mode: process.env.DATABASE_URL ? "database" : "local"
    };
  }

  let inspectedArticles = 0;
  let draftedCandidates = 0;
  let skippedArticles = 0;

  for (const feed of seedFeeds) {
    try {
      const response = await fetch(feed.url, {
        headers: { "User-Agent": "Clear ingestion prototype" }
      });

      if (!response.ok) {
        skippedArticles += 1;
        continue;
      }

      const feedItems = parseRssItems(await response.text()).slice(0, 3);

      for (const item of feedItems) {
        inspectedArticles += 1;
        const relevance = classifyCivicLegalRelevance({
          title: item.title,
          excerpt: item.excerpt
        });

        if (!relevance.relevant) {
          skippedArticles += 1;
          continue;
        }

        const canonicalUrl = canonicalizeUrl(item.url);
        const source = {
          id: contentHashForText(canonicalUrl.href).slice(0, 12),
          title: item.title,
          publisher: feed.publisher,
          url: canonicalUrl.href,
          note: "Ingested source article for draft review.",
          type: "article" as const
        };

        const draft = await aiDraftArticleCompanion({
          title: item.title,
          url: canonicalUrl.href,
          publisher: feed.publisher,
          excerpt: item.excerpt,
          contextSources: [source]
        });

        await storeDraftCandidate({
          slug: draft.document.metadata.slug,
          title: draft.document.metadata.title,
          topicTags: relevance.topicTags,
          priorityReason: relevance.reason,
          document: draft.document,
          modelName: draft.modelName,
          modelMetadata: draft.modelMetadata
        });
        draftedCandidates += 1;
      }
    } catch {
      skippedArticles += 1;
    }
  }

  return {
    fetchedFeeds: seedFeeds.length,
    inspectedArticles,
    draftedCandidates,
    skippedArticles,
    mode: process.env.DATABASE_URL ? "database" : "local"
  };
}

export async function ingestManualUrl(input: {
  url: string;
  title?: string;
  publisher?: string;
  html?: string;
}) {
  const article = input.html
    ? extractArticleFromHtml(input.html)
    : {
        title: input.title || canonicalizeUrl(input.url).hostname,
        excerpt: "",
        bodyText: ""
      };
  const manualArticle = await createManualRawArticle({
    url: input.url,
    title: article.title,
    publisher: input.publisher
  });
  const canonicalUrl = canonicalizeUrl(input.url);
  const relevance = classifyCivicLegalRelevance(article);
  const source: ArticleCompanionDocument["sources"][number] = {
    id: contentHashForText(canonicalUrl.href).slice(0, 12),
    title: article.title,
    publisher: input.publisher || canonicalUrl.hostname,
    url: canonicalUrl.href,
    note: "Manual source article submitted by an internal reviewer.",
    type: "article"
  };
  const draft = await aiDraftArticleCompanion({
    title: article.title,
    url: canonicalUrl.href,
    publisher: source.publisher,
    excerpt: article.excerpt,
    bodyText: article.bodyText,
    contextSources: [source]
  });
  const candidate = await storeDraftCandidate({
    slug: slugify(article.title),
    title: article.title,
    topicTags: relevance.topicTags.length ? relevance.topicTags : ["Manual"],
    priorityReason: relevance.reason,
    document: draft.document,
    modelName: draft.modelName,
    modelMetadata: draft.modelMetadata
  });

  return {
    rawArticle: manualArticle,
    candidate,
    draft: {
      slug: draft.document.metadata.slug,
      title: draft.document.metadata.title
    }
  };
}
